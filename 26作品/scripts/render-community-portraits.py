"""Animate the four original launch portraits. Requires Pillow and an ffmpeg with libx264."""

from math import sin, tau
import os
from pathlib import Path
import subprocess

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ART = Path(__file__).resolve().parents[1] / "assets/chanjing-community"
FPS = 30
BACKDROPS = {"image": "#f4e9ff", "agent": "#f4f8ff", "video": "#e6ebff", "avatar": "#ffede8"}

# Each joint is (center, radius, displacement in original pixels, timing track).
# The compact support leaves faces, hands and the roots of the hair in place.
JOINTS = {
    "image": [
        (82, 363, 34, 18, 0, 8, "print"),
    ],
    "agent": [
        (30, 191, 58, 71, -12, -7, "hair"), (51, 235, 66, 50, -14, -4, "tip"),
        (84, 255, 42, 32, -6, -3, "end"), (261, 191, 58, 63, 10, -5, "hair"),
        (279, 254, 75, 54, 16, -6, "tip"), (225, 276, 41, 37, 7, -2, "end"),
    ],
    "avatar": [
        (63, 186, 31, 69, -5, -2, "hair"), (37, 299, 54, 89, -12, -4, "tip"),
        (53, 398, 68, 71, -16, -3, "end"), (112, 389, 47, 78, -9, 1, "tip"),
        (264, 259, 39, 65, 7, -2, "hair"), (265, 325, 47, 63, 10, -3, "tip"),
    ],
    "video": [
        (289, 100, 85, 64, 9, -4, "hair"), (358, 93, 47, 40, 8, -4, "tip"),
        (103, 123, 84, 53, -8, -3, "tip"),
    ],
}


def smooth(start, end, time):
    t = min(1, max(0, (time - start) / (end - start)))
    return t * t * (3 - 2 * t)


def breeze(time, lag):
    t = max(0, time - lag)
    return sin(tau * 1.02 * t) * smooth(0, .14, t) * (1 - smooth(.28, 1.75, t))


def prepare_mesh(size, joints):
    width, height = size
    xs = [*range(0, width, 10), width]
    ys = [*range(0, height, 10), height]
    vertices = []
    for y in ys:
        for x in xs:
            influences = []
            for cx, cy, rx, ry, dx, dy, track in joints:
                weight = max(0, 1 - ((x-cx)/rx)**2 - ((y-cy)/ry)**2)**2
                if weight:
                    influences.append((dx * weight, dy * weight, track))
            vertices.append((x, y, influences))
    cells = []
    for row, (y, bottom) in enumerate(zip(ys, ys[1:])):
        for col, (x, right) in enumerate(zip(xs, xs[1:])):
            top = row * len(xs) + col
            below = top + len(xs)
            cells.append(((x, y, right, bottom), (top, below, below + 1, top + 1)))
    return vertices, cells


def deform(source, mesh, time):
    tracks = {
        "hair": breeze(time, 0), "tip": breeze(time, .055), "end": breeze(time, .14),
        "print": smooth(.23, .63, time) * (1 - smooth(.94, 1.64, time)),
    }
    vertices, cells = mesh
    coords = []
    for x, y, influences in vertices:
        for dx, dy, track in influences:
            x -= tracks[track] * dx
            y -= tracks[track] * dy
        coords.append((x, y))
    quads = [(box, sum((coords[i] for i in corners), ())) for box, corners in cells]
    return source.transform(source.size, Image.Transform.MESH, quads, Image.Resampling.BICUBIC).convert("RGBA")


def sample_sparks(image):
    alpha = image.getchannel("A")
    sparks = []
    # Smaller accents lift from the original stars, which stay on the printed card.
    for seed, travel, turn, lag in [
        ((339, 42), (25, -32), -32, 0), ((277, 37), (12, -19), 0, .12),
        ((92, 68), (-21, -28), 29, .07), ((350, 201), (21, -18), 0, .17),
    ]:
        mask = alpha.point(lambda a: 255 if a > 12 else 0)
        ImageDraw.floodfill(mask, seed, 128)
        mask = mask.point(lambda a: 255 if a == 128 else 0).filter(ImageFilter.MaxFilter(5))
        cut = ImageChops.multiply(alpha, mask)
        box = cut.getbbox()
        piece = image.crop(box)
        piece.putalpha(cut.crop(box))
        sparks.append((piece, ((box[0]+box[2])/2, (box[1]+box[3])/2), travel, turn, lag))
    return sparks


def place_sparks(frame, sparks, time):
    for piece, (x, y), (dx, dy), turn, lag in sparks:
        t = time - lag
        travel = 1 - (1 - smooth(-.10, 1.02, t))**2
        visibility = smooth(0, .16, t) * (1 - smooth(.39, .99, t))
        if not visibility:
            continue
        scale = .62 - .26 * travel
        size = (round(piece.width * scale), round(piece.height * scale))
        flying = piece.convert("RGBa").resize(size, Image.Resampling.LANCZOS)
        flying = flying.rotate(turn * travel, Image.Resampling.BICUBIC, expand=True).convert("RGBA")
        flying.putalpha(flying.getchannel("A").point(lambda a: round(a * visibility)))
        left = x + dx * travel - flying.width / 2
        top = y + dy * travel - flying.height / 2
        frame.alpha_composite(flying, (round(left), round(top)))


def lens_glint(frame, time):
    strength = smooth(.025, .15, time) * (1 - smooth(.17, .48, time))
    if not strength:
        return
    light = Image.new("L", frame.size)
    draw = ImageDraw.Draw(light)
    draw.ellipse((71, 299, 94, 322), fill=round(205 * strength))
    draw.ellipse((77, 303, 87, 313), fill=round(255 * strength))
    draw.ellipse((52, 279, 63, 288), fill=round(218 * strength))
    frame.paste((255, 242, 207, 255), mask=light.filter(ImageFilter.GaussianBlur(4)))


def render(name, background):
    original = Image.open(ART / f"{name}-character.webp").convert("RGBA")
    sparks = sample_sparks(original) if name == "video" else []
    source = original.convert("RGBa")
    mesh = prepare_mesh(source.size, JOINTS[name])
    destination = ART / f"{name}-portrait-motion.mp4"
    still = Image.new("RGB", original.size, background)
    still.paste(original, mask=original.getchannel("A"))
    changed = Image.new("L", original.size)
    command = [
        os.environ.get("FFMPEG_BINARY", "ffmpeg"), "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{source.width}x{source.height}",
        "-r", str(FPS), "-i", "-", "-an", "-vf", "scale=trunc(iw/2)*2:ih:out_color_matrix=bt709",
        "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_trc", "iec61966-2-1", "-color_primaries", "bt709",
        "-movflags", "+faststart", str(destination),
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for index in range(2 * FPS):
            time = index / FPS
            frame = deform(source, mesh, time)
            place_sparks(frame, sparks, time)
            if name == "image":
                lens_glint(frame, time)
            matte = Image.new("RGB", frame.size, background)
            matte.paste(frame, mask=frame.getchannel("A"))
            red, green, blue = ImageChops.difference(matte, still).split()
            delta = ImageChops.lighter(ImageChops.lighter(red, green), blue)
            changed = ImageChops.lighter(changed, delta)
            encoder.stdin.write(matte.tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError(f"Encoding {name} failed")
    # Only composite the moving pixels over the photograph. Faces and clothes retain
    # the original image's detail throughout playback, including on rotated cards.
    coverage = changed.point(lambda a: 255 if a >= 5 else 0)
    coverage = coverage.filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.GaussianBlur(2))
    mask = Image.new("LA", original.size, (255, 0))
    mask.putalpha(coverage)
    mask.save(ART / f"{name}-portrait-mask.png", optimize=True)
    print(f"{destination.name} · {destination.stat().st_size:,} bytes", flush=True)


if __name__ == "__main__":
    for name, background in BACKDROPS.items():
        render(name, background)
