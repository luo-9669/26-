"""Render the finale's shared animated WebP from the three original illustrations (Pillow)."""

from math import cos, radians, sin
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ART = Path(__file__).resolve().parents[1] / "assets/story"
FRAME_MS = 40
PERIOD = 6800
GRID = 12
SHEET = (1224, 1104)
# Slots in the film. The cicada has headroom for the hop. The last two store
# the same travelling star in the desktop and portrait stage coordinates.
DUO = (4, 4, 710, 762)
CICADA = (722, 4, 492, 481)
WAND = (722, 496, 408, 502)
WIDE_STAR = (4, 774, 480, 322)
TALL_STAR = (492, 774, 215, 292)
LAUNCH, LAND, FLICK, CATCH = 840, 1560, 2360, 3000

WAND_ANGLE = [(240, 0), (560, 8), (LAUNCH, -6), (1000, -3), (1280, 2), (1560, 0)]
GLANCE = [(360, 0), (720, -1), (1400, -1), (1800, 0)]
HEAD = [(920, 0), (1460, 4), (1720, -3), (1980, -3), (2180, -7), (FLICK, 7), (2580, 2), (3120, 0)]
EAR = [(1050, 0), (1450, -15), (1640, 6), (1830, -6), (2060, -3), (2250, 5), (2450, -13), (2830, 0)]
VIAL = [(2000, 0), (2280, -8), (2680, 13), (2940, 13), (3160, 19), (3520, -5), (3880, 2), (4320, 0)]
VIAL_LIFT = [(2140, 0), (2660, 24), (2940, 21), (3160, -6), (3600, 28), (3880, 25), (4320, 0)]
GLOW = [(2940, 0), (3090, 1), (3370, .76), (3840, 0)]
CROUCH = [(2660, 0), (2960, 1), (3120, -.32), (3380, 0), (3620, .68), (3950, 0)]
HOP = [(2980, 0), (3160, .78), (3310, 1), (3460, .76), (3620, 0)]
WING = [(2750, 0), (2990, 5), (3150, -13), (3300, 0), (3440, -10), (3640, 2), (3910, 0)]


def ease(value):
    t = min(1, max(0, value))
    return t * t * (3 - 2 * t)


def smooth(start, end, value):
    return ease((value - start) / (end - start))


def sample(keys, time):
    if time <= keys[0][0]:
        return keys[0][1]
    for (start, a), (end, b) in zip(keys, keys[1:]):
        if time <= end:
            return a + (b - a) * smooth(start, end, time)
    return keys[-1][1]


def rotate(x, y, pivot_x, pivot_y, degrees):
    angle = radians(degrees)
    dx, dy = x - pivot_x, y - pivot_y
    return pivot_x + cos(angle)*dx - sin(angle)*dy, pivot_y + sin(angle)*dx + cos(angle)*dy


def warp(frame, source, box, mapping):
    """Resample a soft joint in premultiplied color without disturbing the rest of the art."""
    left, top, right, bottom = box
    xs = [*range(left, right, GRID), right]
    ys = [*range(top, bottom, GRID), bottom]
    rows = [[mapping(x, y) for x in xs] for y in ys]
    mesh = []
    for row, (y, next_y) in enumerate(zip(ys, ys[1:])):
        for col, (x, next_x) in enumerate(zip(xs, xs[1:])):
            quad = (*rows[row][col], *rows[row+1][col],
                    *rows[row+1][col+1], *rows[row][col+1])
            mesh.append(((x-left, y-top, next_x-left, next_y-top), quad))
    patch = source.transform((right-left, bottom-top), Image.Transform.MESH,
                             mesh, Image.Resampling.BICUBIC)
    frame.paste(patch.convert("RGBA"), (left, top))


def split_art(image, selection):
    """Separate foreground pixels exactly, leaving the two layers aligned at rest."""
    alpha = image.getchannel("A")
    moving_alpha = ImageChops.multiply(alpha, selection)
    moving, fixed = image.copy(), image.copy()
    moving.putalpha(moving_alpha)
    fixed.putalpha(ImageChops.subtract(alpha, moving_alpha))
    return fixed, moving


def cut_prop(image, polygon):
    mask = Image.new("L", image.size)
    ImageDraw.Draw(mask).polygon(polygon, fill=255)
    return split_art(image, mask)


def wand_star(base):
    # Reuse the large cyan/violet star that was already drawn on the wand.
    alpha = base.getchannel("A")
    component = alpha.point(lambda a: int(a > 12))
    ImageDraw.floodfill(component, (101, 228), 2)
    component = component.point(lambda v: 255 if v == 2 else 0).filter(ImageFilter.MaxFilter(5))
    star = base.copy()
    star.putalpha(ImageChops.multiply(alpha, component))
    box = star.getbbox()
    assert 40 < box[2]-box[0] < 110 and 40 < box[3]-box[1] < 110
    clean = base.copy()
    clean.putalpha(ImageChops.subtract(alpha, star.getchannel("A")))
    return clean, star.crop(box), box


def wand_pose(original, clean, star, box, time):
    angle, glance = sample(WAND_ANGLE, time), sample(GLANCE, time)
    base = original
    if LAUNCH <= time < 4040:
        base = clean.copy()
        visibility = smooth(3680, 4040, time)
        if visibility:
            returning = star.copy()
            returning.putalpha(star.getchannel("A").point(lambda a: round(a*visibility)))
            base.alpha_composite(returning, box[:2])
    frame = base.copy()
    if angle:
        frame, prop = cut_prop(base, [(0, 85), (165, 85), (165, 414), (205, 455),
                                      (238, 493), (246, 605), (0, 605)])

        def wrist(x, y):
            weight = (1-smooth(170, 240, x)) * (1-smooth(492, 619, y))
            return rotate(x, y, 164, 547, -angle*weight)
        warp(prop, prop.convert("RGBa"), (0, 100, 249, 630), wrist)
        frame.alpha_composite(prop)
    if glance:
        source = frame.convert("RGBa")

        def pupils(x, y):
            # Both irises track the departing spark while the lids stay planted.
            cx = 362 if x < 404 else 443
            weight = 1-smooth(.68, 1.15, ((x-cx)**2/38**2+(y-285)**2/45**2)**.5)
            return x-9*glance*weight, y-4*glance*weight
        warp(frame, source, (306, 235, 497, 343), pupils)
    return frame


def duo_pose(base, time):
    head, ear = sample(HEAD, time), sample(EAR, time)
    vial, lift, glow = sample(VIAL, time), sample(VIAL_LIFT, time), sample(GLOW, time)
    frame = base.copy()
    if glow:
        # The caught spark lights the liquid from inside its existing glass outline.
        box = (486, 596, 578, 744)
        patch = frame.crop(box)
        mask = Image.new("L", patch.size)
        ImageDraw.Draw(mask).ellipse((32, 34, 70, 122), fill=round(205*glow))
        mask = mask.filter(ImageFilter.GaussianBlur(8))
        lit = Image.composite(Image.new("RGBA", patch.size, (228, 207, 255, 255)), patch, mask)
        lit.putalpha(patch.getchannel("A"))
        frame.paste(lit, box[:2])
    if vial or lift:
        frame, prop = cut_prop(frame, [(545, 460), (704, 460), (704, 870), (487, 870),
                                       (448, 800), (448, 754), (471, 704), (493, 670),
                                       (512, 644), (516, 600), (520, 578), (540, 568)])

        def wrist(x, y):
            weight = smooth(460, 531, x) * smooth(452, 505, y) * (1-smooth(745, 856, y))
            return rotate(x, y+lift*weight, 502, 757, -vial*weight)
        warp(prop, prop.convert("RGBa"), (448, 447, 704, 865), wrist)
        frame.alpha_composite(prop)
    if head or ear:
        def listen(x, y):
            weight = 1-smooth(350, 490, y)
            x, y = rotate(x, y, 868, 397, -head*weight)
            tip = smooth(910, 970, x)*smooth(146, 207, y)*(1-smooth(278, 357, y))
            return rotate(x, y, 935, 237, -ear*tip)
        warp(frame, base.convert("RGBa"), (641, 0, 1125, 497), listen)
    return frame


def cicada_layers(base):
    # The diffuse contact shadow and the fully opaque feet overlap in the source.
    # Keep the connected character silhouette with its two-pixel antialiased edge.
    selection = base.getchannel("A").point(lambda a: int(a > 130))
    ImageDraw.floodfill(selection, (250, 260), 2)
    selection = selection.point(lambda v: 255 if v == 2 else 0).filter(ImageFilter.MaxFilter(5))
    ImageDraw.Draw(selection).rectangle((0, 0, 456, 368), fill=255)
    ground, body = split_art(base, selection)
    padded = Image.new("RGBA", CICADA[2:])
    padded.alpha_composite(body, (18, 36))
    return ground, padded


def cicada_pose(ground, body, time):
    crouch, hop, wing = sample(CROUCH, time), sample(HOP, time), sample(WING, time)
    frame = body.copy()
    if crouch or wing or hop:
        def leap(x, y):
            x, y = x-18, y-36
            weight = 1-smooth(354, 425, y)
            x, y = rotate(x, y, 310, 410, -(3.6*crouch-2.4*hop)*weight)
            y = 410+(y-410)/(1-.040*crouch)
            edge = 131-.40*(y-150)
            weight = smooth(125, 182, y)*(1-smooth(edge+6, edge+48, x))
            x, y = rotate(x, y, 125, 148, -wing*weight)
            return x+18, y+36
        warp(frame, body.convert("RGBa"), (0, 0, *body.size), leap)
    result = Image.new("RGBA", CICADA[2:])
    result.alpha_composite(ground, (18, 36))
    result.alpha_composite(frame, (round(6*hop), -round(29*hop)))
    return result


def stage_point(role, point, portrait):
    w, h = (504, 400) if portrait else (1210, 500)
    if role == "wand":
        scale = h*(.44 if portrait else .71)/804
        left, top = w-653*scale, h-804*scale
    else:
        scale = h*(.80 if portrait else 1)/1207
        left, top = (w-1125*scale)/2, h*(.04 if portrait else 0)
    return left+point[0]*scale, top+point[1]*scale


def flight(a, b, t, arch):
    # The horizontal travel stays readable at the top of the arc.
    return a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t-4*arch*t*(1-t)


def spark_pose(sprite, star_center, time, portrait):
    slot = TALL_STAR if portrait else WIDE_STAR
    tile = Image.new("RGBA", slot[2:])
    if not LAUNCH <= time < CATCH+120:
        return tile
    left, top = (214, 24) if portrait else (540, 32)
    wand_scale = (400*.44 if portrait else 500*.71)/804
    rest_size = 18 if portrait else 29

    def on_nose(t):
        x, y = rotate(728, 248, 868, 397, sample(HEAD, t))
        x, y = stage_point("duo", (x, y), portrait)
        return x, y-rest_size*.40
    if time < LAND:
        t = (time-LAUNCH)/(LAND-LAUNCH)
        start = stage_point("wand", rotate(*star_center, 164, 547, sample(WAND_ANGLE, LAUNCH)), portrait)
        x, y = flight(start, on_nose(LAND), t, 70 if portrait else 80)
        width = sprite.width*wand_scale*(1-t)+rest_size*t
        angle = 88*ease(t)
    elif time < FLICK:
        x, y = on_nose(time)
        width = rest_size*(1+.08*sin(3.14159*(time-LAND)/(FLICK-LAND)))
        angle = 88
    else:
        t = min(1, (time-FLICK)/(CATCH-FLICK))
        rim = rotate(556, 592, 502, 757, sample(VIAL, CATCH))
        end = stage_point("duo", (rim[0], rim[1]-sample(VIAL_LIFT, CATCH)), portrait)
        x, y = flight(on_nose(FLICK), end, t, 37 if portrait else 63)
        width = rest_size*(1-.42*t)*(1-smooth(CATCH-40, CATCH+120, time))
        angle = 88+95*t
    if width >= 1:
        stamp = sprite.resize((max(1, round(width)), max(
            1, round(width*sprite.height/sprite.width))), Image.Resampling.LANCZOS)
        stamp = stamp.rotate(angle, Image.Resampling.BICUBIC, expand=True)
        px, py = round(x-left-stamp.width/2), round(y-top-stamp.height/2)
        tile.alpha_composite(stamp, (px, py))
    return tile


def build():
    def load(name):
        return Image.open(ART/f"finale-{name}.webp").convert("RGBA")
    cicada, duo, wand = load("cicada"), load("researcher-and-deer"), load("wand")
    clean, star, box = wand_star(wand)
    ground, insect = cicada_layers(cicada)
    center = ((box[0]+box[2])/2, (box[1]+box[3])/2)
    frames, durations = [], []
    for time in range(0, 4360, FRAME_MS):
        frame = Image.new("RGBA", SHEET)
        frame.paste(duo_pose(duo, time).resize(DUO[2:], Image.Resampling.LANCZOS), DUO[:2])
        frame.paste(cicada_pose(ground, insect, time), CICADA[:2])
        frame.paste(wand_pose(wand, clean, star, box, time).resize(
            WAND[2:], Image.Resampling.LANCZOS), WAND[:2])
        for slot, portrait in ((WIDE_STAR, False), (TALL_STAR, True)):
            frame.paste(spark_pose(star, center, time, portrait), slot[:2])
        # Author the slots on a logical grid. The 3/4 export still oversamples the
        # largest displayed actor, and avoids decoding full illustration sheets on phones.
        frames.append(frame.resize((SHEET[0]*3//4, SHEET[1]*3//4), Image.Resampling.LANCZOS))
        durations.append(FRAME_MS)
    durations[-1] += PERIOD-sum(durations)
    dest = ART/"finale-star-scene.webp"
    frames[0].save(dest, save_all=True, append_images=frames[1:], duration=durations, loop=0,
                   background=(0, 0, 0, 0), quality=83, method=4, minimize_size=True, allow_mixed=True, kmin=0, kmax=0)
    print(f"{dest.name}: {PERIOD} ms, {dest.stat().st_size:,} bytes", flush=True)


if __name__ == "__main__":
    build()
