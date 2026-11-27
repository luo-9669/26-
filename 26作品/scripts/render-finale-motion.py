"""Animate the three existing finale illustrations. Requires Pillow with animated WebP support."""

from math import cos, hypot, radians, sin
from pathlib import Path

from PIL import Image, ImageDraw

ART = Path(__file__).resolve().parents[1] / "assets/story"
FRAME_MS = 40
GRID = 12

# Keyframes are milliseconds and degrees, except for the wand's glint (0..1).
WING = [(240, 0), (440, -6.2), (640, .7), (880, -4.5), (1160, 0)]
VIAL = [(800, 0), (1080, -3.2), (1480, 6.8), (1840, -2.8), (2160, 0)]
HEAD = [(1840, 0), (2280, -3.4), (2480, -3.4), (3120, 0)]
EAR = [(2000, 0), (2280, -7.5), (2480, -5.8), (2600, -6.6), (3000, 0)]
WAND = [(2800, 0), (3040, -2.1), (3320, 4.5), (3760, 0)]
GLINT = [(3120, 0), (3420, 1), (3640, .28), (3960, 0)]


def smooth(low, high, value):
    t = min(1, max(0, (value - low) / (high - low)))
    return t * t * (3 - 2 * t)


def sample(keys, time):
    if time <= keys[0][0]:
        return keys[0][1]
    for (start, a), (end, b) in zip(keys, keys[1:]):
        if time <= end:
            return a + (b - a) * smooth(start, end, time)
    return keys[-1][1]


def unrotate(x, y, pivot_x, pivot_y, angle):
    angle = radians(-angle)
    dx, dy = x - pivot_x, y - pivot_y
    return (pivot_x + cos(angle) * dx - sin(angle) * dy,
            pivot_y + sin(angle) * dx + cos(angle) * dy)


def warp(frame, source, box, mapping):
    """Sample a softly weighted joint on a grid in the original artwork's coordinates."""
    left, top, right, bottom = box
    xs = [*range(left, right, GRID), right]
    ys = [*range(top, bottom, GRID), bottom]
    rows = [[mapping(x, y) for x in xs] for y in ys]
    mesh = []
    for row, (y, next_y) in enumerate(zip(ys, ys[1:])):
        for col, (x, next_x) in enumerate(zip(xs, xs[1:])):
            quad = (*rows[row][col], *rows[row + 1][col],
                    *rows[row + 1][col + 1], *rows[row][col + 1])
            mesh.append(((x - left, y - top, next_x - left, next_y - top), quad))
    patch = source.transform((right - left, bottom - top), Image.Transform.MESH,
                             mesh, Image.Resampling.BICUBIC)
    frame.paste(patch.convert("RGBA"), (left, top))


def cicada(frame, source, wing):
    def wing_joint(x, y):
        edge = 131 - .40 * (y - 150)
        weight = smooth(127, 183, y) * (1 - smooth(edge + 5, edge + 45, x))
        return unrotate(x, y, 125, 148, wing * weight)
    if wing:
        warp(frame, source, (0, 120, 190, 390), wing_joint)


def duo(frame, source, vial, head, ear):
    def wrist(x, y):
        weight = smooth(487, 530, x) * smooth(492, 519, y) * (1 - smooth(747, 817, y))
        return unrotate(x, y, 515, 747, vial * weight)

    def listen(x, y):
        # The collar stays planted. The outer ear follows the turn a little later.
        head_weight = 1 - smooth(355, 480, y)
        x, y = unrotate(x, y, 874, 366, head * head_weight)
        ear_weight = smooth(921, 975, x) * smooth(154, 207, y) * (1 - smooth(283, 352, y))
        return unrotate(x, y, 939, 241, ear * ear_weight)

    if vial:
        warp(frame, source, (475, 481, 684, 825), wrist)
    if head or ear:
        warp(frame, source, (665, 0, 1112, 484), listen)


def wand(frame, source, angle, glint):
    if not (angle or glint):
        return

    def wand_tip(x, y):
        weight = (1 - smooth(153, 222, x)) * (1 - smooth(519, 599, y))
        x, y = unrotate(x, y, 160, 534, angle * weight)
        # Each of the two original four-point stars expands around its own center.
        for cx, cy, radius in [(47, 190, 35), (101, 228, 53)]:
            dist = hypot(x - cx, y - cy)
            influence = 1 - smooth(radius * .80, radius * 1.25, dist)
            scale = 1 + .18 * glint * influence
            x, y = cx + (x - cx) / scale, cy + (y - cy) / scale
        return x, y

    if glint:
        color = source.convert("RGBA")
        mask = Image.new("L", color.size)
        ImageDraw.Draw(mask).polygon([(5, 142), (151, 142), (151, 277), (85, 277),
                                     (83, 253), (62, 244), (45, 255), (5, 255)],
                                    fill=round(58 * glint))
        lit = Image.composite(Image.new("RGB", color.size, "white"), color.convert("RGB"), mask)
        lit.putalpha(color.getchannel("A"))
        source = lit.convert("RGBa")
    warp(frame, source, (0, 126, 226, 604), wand_tip)


def render(name, tracks, period, pose):
    base = Image.open(ART / f"finale-{name}.webp").convert("RGBA")
    # Interpolating premultiplied colors keeps the antialiased outlines clean.
    source = base.convert("RGBa")
    frames, durations = [], []
    last = None
    for time in range(0, period, FRAME_MS):
        values = tuple(sample(track, time) for track in tracks)
        if values == last:
            durations[-1] += FRAME_MS
            continue
        frame = base.copy()
        pose(frame, source, *values)
        frames.append(frame)
        durations.append(FRAME_MS)
        last = values
    dest = ART / f"finale-{name}-idle.webp"
    frames[0].save(dest, save_all=True, append_images=frames[1:], duration=durations, loop=0,
                   background=(0, 0, 0, 0), quality=89, method=4, kmin=0, kmax=0)
    print(f"{dest.name}: {len(frames)} poses, {sum(durations)} ms, {dest.stat().st_size:,} bytes", flush=True)


if __name__ == "__main__":
    render("cicada", [WING], 4240, cicada)
    render("researcher-and-deer", [VIAL, HEAD, EAR], 5840, duo)
    render("wand", [WAND, GLINT], 5120, wand)
