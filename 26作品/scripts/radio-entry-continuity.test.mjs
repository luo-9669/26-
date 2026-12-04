import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright-chromium';

const root = new URL('../', import.meta.url);

async function sampleEntry(t, measure, width = 384) {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.route('http://portfolio.test/**', route => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({ path: fileURLToPath(new URL('.' + pathname, root)) });
  });
  await page.goto('http://portfolio.test/index.html#about');
  await page.evaluate(async width => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = width * 9 / 16;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    window.readClip = async path => {
      const video = document.createElement('video');
      const ready = new Promise(resolve => video.addEventListener('loadeddata', resolve, { once: true }));
      video.src = URL.createObjectURL(await (await fetch(path)).blob());
      await ready;
      return async (frame, [x, y, w, h]) => {
        const target = (frame + .5) / 60;
        if (video.currentTime !== target) {
          const seeked = new Promise(resolve => video.addEventListener('seeked', resolve, { once: true }));
          video.currentTime = target;
          await seeked;
        }
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        return context.getImageData(x, y, w, h).data;
      };
    };
    window.readMaster = await window.readClip(document.querySelector('#radio-door').dataset.src);
  }, width);
  return page.evaluate(measure);
}

test('the performer, the chair and the over-the-shoulder move follow the original shot', async t => {
  const poses = await sampleEntry(t, async () => {
    const readOriginal = await window.readClip('assets/story/radio-room-entry-4s.mp4');
    // Positions are inside the filmed shoes, hand on the chair, coat, and turning headband.
    const samples = [
      [49, [174, 0, 33, 30], 172], [49, [174, 0, 33, 30], 173],
      [100, [173, 146, 49, 48]], [126, [183, 76, 47, 34]], [140, [241, 51, 58, 80]],
      [154, [168, 34, 47, 30]], [160, [160, 37, 58, 56]], [166, [145, 46, 70, 59]],
      [173, [123, 32, 102, 76]], [177, [105, 35, 108, 79]], [184, [25, 12, 108, 85]],
    ];
    const results = [];
    // After the switch, each master frame advances exactly one original exposure.
    for (const [source, rect, master = 152 + source] of samples) {
      const a = await readOriginal(source, rect);
      const b = await window.readMaster(master, rect);
      let sa = 0, sb = 0, aa = 0, ab = 0, bb = 0;
      for (let i = 0; i < a.length; i += 4) {
        const x = .213 * a[i] + .715 * a[i + 1] + .072 * a[i + 2];
        const y = .213 * b[i] + .715 * b[i + 1] + .072 * b[i + 2];
        sa += x; sb += y; aa += x * x; ab += x * y; bb += y * y;
      }
      const n = rect[2] * rect[3];
      const correlation = (ab - sa * sb / n) / Math.sqrt((aa - sa * sa / n) * (bb - sb * sb / n));
      results.push({ master, source, correlation });
    }
    return results;
  });
  for (const { master, source, correlation } of poses) {
    assert.ok(correlation > .9,
      `pose at film frame ${master} differs from original frame ${source} (correlation ${correlation.toFixed(3)})`);
  }
});

test('the doorway light reaches the whole room while the performer steps inside', async t => {
  const levels = await sampleEntry(t, async () => {
    const original = await window.readClip('assets/story/radio-room-entry-4s.mp4');
    const regions = {
      leftWall: [333, 124, 37, 26], rightFigure: [568, 23, 34, 31], desktop: [375, 64, 51, 20],
      sleeve: [537, 177, 14, 14], floorLeft: [354, 258, 35, 34], floorRight: [560, 260, 25, 28],
    };
    function medianLight(pixels) {
      const values = [];
      for (let i = 0; i < pixels.length; i += 4) {
        values.push(.213 * pixels[i] + .715 * pixels[i + 1] + .072 * pixels[i + 2]);
      }
      return values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
    }
    const result = [];
    for (const [name, rect] of Object.entries(regions)) {
      const filmed = medianLight(await original(51, rect));
      const actual = medianLight(await window.readMaster(177, rect));
      result.push({ name, filmed, actual });
    }
    return result;
  }, 960);
  for (const { name, filmed, actual } of levels) {
    assert.ok(Math.abs(actual - filmed) < 19,
      `${name} at the open door measures ${actual.toFixed(1)} against the filmed ${filmed.toFixed(1)}`);
  }
});

test('the left skirting follows the filmed edge when the performer releases the switch', async t => {
  const error = await sampleEntry(t, async () => {
    const original = await window.readClip('assets/story/radio-room-entry-4s.mp4');
    const left = 271, top = 320, width = 35, height = 25;
    const rect = [left, top, width, height];
    const filmed = await original(87, rect);
    const actual = await window.readMaster(239, rect);
    // Follow the reflection along the bead, stopping before it meets the dark cable on the floor.
    function ridge(pixels, y) {
      const center = Math.floor(299 - .84 * (y - 318));
      const light = x => {
        const i = 4 * ((y - top) * width + x - left);
        return .213 * pixels[i] + .715 * pixels[i + 1] + .072 * pixels[i + 2];
      };
      let peak = -Infinity, ridgeX;
      for (let x = Math.max(left + 1, center - 10); x <= Math.min(left + width - 2, center + 10); x++) {
        const luma = light(x - 1) + 2 * light(x) + light(x + 1);
        if (luma > peak) { peak = luma; ridgeX = x; }
      }
      return ridgeX;
    }
    const squared = [];
    for (let y = 321; y <= 343; y++) squared.push((ridge(actual, y) - ridge(filmed, y)) ** 2);
    return Math.sqrt(squared.reduce((sum, v) => sum + v, 0) / squared.length);
  }, 960);
  assert.ok(error < 1.25, `the skirting kinks away from the photographed line by ${error.toFixed(2)} pixels RMS`);
});

test('the rounded chair rim is visible at the doorway and the old shelf clears the seated collar', async t => {
  const { rimCorrelation, shelfPixels } = await sampleEntry(t, async () => {
    const original = await window.readClip('assets/story/radio-room-entry-4s.mp4');
    const rim = [530, 74, 23, 16];
    function luma(pixels) {
      const result = [];
      for (let i = 0; i < pixels.length; i += 4) {
        result.push(.213 * pixels[i] + .715 * pixels[i + 1] + .072 * pixels[i + 2]);
      }
      return result;
    }
    const a = luma(await original(48, rim)), b = luma(await window.readMaster(170, rim));
    const mean = values => values.reduce((sum, v) => sum + v, 0) / values.length;
    const meanA = mean(a), meanB = mean(b);
    const dot = a.reduce((sum, x, i) => sum + (x - meanA) * (b[i] - meanB), 0);
    const length = (v, avg) => Math.sqrt(v.reduce((sum, x) => sum + (x - avg) ** 2, 0));
    // The bright strip on the old shelf was exposed immediately to the left of the hoodie.
    const collar = await window.readMaster(303, [380, 101, 25, 20]);
    let shelfPixels = 0;
    for (let i = 0; i < collar.length; i += 4) {
      if (Math.min(collar[i], collar[i + 1], collar[i + 2]) > 120) shelfPixels++;
    }
    return { rimCorrelation: dot / (length(a, meanA) * length(b, meanB)), shelfPixels };
  }, 960);
  assert.ok(rimCorrelation > .85, `the chair rim has lost its photographed arc (${rimCorrelation.toFixed(2)})`);
  assert.ok(shelfPixels < 8, `${shelfPixels} bright shelf pixels remain beside the collar`);
});

test('the hallway wall stays steady as the performer reaches for the light switch', async t => {
  const levels = await sampleEntry(t, async () => {
    const values = [];
    for (let frame = 172; frame <= 246; frame++) {
      const rgba = await window.readMaster(frame, [304, 0, 80, 144]);
      let sum = 0;
      for (let i = 0; i < rgba.length; i += 4) sum += .213 * rgba[i] + .715 * rgba[i + 1] + .072 * rgba[i + 2];
      values.push(sum / (rgba.length / 4));
    }
    return values;
  });
  assert.ok(Math.max(...levels) < 36, 'the door reflection flares up on the right wall');
  const atSwitch = levels.slice(205 - 172);
  const rise = Math.max(...atSwitch.map((v, i) => v - Math.min(...atSwitch.slice(0, i + 1))));
  assert.ok(rise < 5, `a second pool of light sweeps up the right wall by ${rise.toFixed(1)} levels`);
  const step = Math.max(...levels.slice(1).map((v, i) => Math.abs(v - levels[i])));
  assert.ok(step < 2.5, `the wall changes by ${step.toFixed(1)} levels in one frame`);
});

test('a late download holds the half-open door and the entry shot hands off directly to the live desk', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  let release;
  const download = new Promise(resolve => { release = resolve; });
  await page.route('http://portfolio.test/**', async route => {
    const { pathname } = new URL(route.request().url());
    if (pathname.endsWith('/radio-room-film.mp4')) await download;
    await route.fulfill({ path: fileURLToPath(new URL('.' + pathname, root)) });
  });
  await page.goto('http://portfolio.test/index.html#about', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    const intro = document.querySelector('#intro'), pages = document.querySelector('#pages');
    pages.scrollTop = intro.offsetHeight - pages.clientHeight;
  });
  await page.waitForSelector('#intro[data-awaiting-scroll]', { state: 'attached' });
  await page.keyboard.press('ArrowDown');
  await page.waitForSelector('#intro[data-exiting]', { state: 'attached' });
  const handoff = page.evaluate(() => new Promise(resolve => {
    const intro = document.querySelector('#intro'), door = document.querySelector('#radio-door');
    const passage = document.querySelector('#radio-passage');
    const stale = [];
    const movingOpacity = new Set(), revealOpacity = new Set();
    function inspect() {
      if (!intro.hasAttribute('data-exiting')) {
        resolve({ stale, moving: [...movingOpacity], reveal: [...revealOpacity] });
        return;
      }
      const style = getComputedStyle(door);
      const opacity = Number(getComputedStyle(passage).opacity);
      if (opacity < .99 && style.display !== 'none' &&
          style.visibility === 'visible' && Number(style.opacity) > 0 && door.currentTime < 1.25 - 1 / 60) {
        stale.push(door.currentTime);
      }
      if (intro.hasAttribute('data-desk-reveal')) {
        revealOpacity.add(opacity);
      } else if (passage.currentTime >= 4 && passage.currentTime <= 5.85) {
        movingOpacity.add(opacity);
      }
      requestAnimationFrame(inspect);
    }
    inspect();
  }));
  release();
  const result = await handoff;
  assert.deepEqual(result.stale, [], 'the closed-door frame appeared over the half-open door');
  assert.deepEqual(result.moving, [1], 'the moving shot must fully cover the live desk');
  assert.deepEqual(result.reveal, [0], 'only the live desk should be visible as the controls appear');
});

test('the headband stays opaque and the old shelf disappears behind the filmed hair', async t => {
  const values = await sampleEntry(t, async () => {
    const original = await window.readClip('assets/story/radio-room-entry-4s.mp4');
    const bandError = [], shelf = [];
    // Compare the same orange pixels in the two exposures as the head passes the monitor.
    for (let frame = 154; frame <= 184; frame++) {
      const rect = [0, 25, 255, 78];
      const a = await original(frame, rect);
      const b = await window.readMaster(152 + frame, rect);
      let count = 0, error = 0, paper = 0, stillBright = 0;
      for (let i = 0; i < a.length; i += 4) {
        const pixel = i / 4, x = pixel % rect[2], y = rect[1] + Math.floor(pixel / rect[2]);
        if (a[i] - a[i + 2] > 55 && a[i] - a[i + 1] > 22) {
          error += Math.abs((b[i] - b[i + 2]) - (a[i] - a[i + 2]));
          count++;
        }
        if (frame >= 155 && frame <= 158 && x > 151 && x < 232 && y < 54 &&
            Math.min(a[i], a[i + 1], a[i + 2]) > 155 && Math.abs(a[i + 2] - a[i + 1]) < 19) {
          paper++;
          if (Math.min(b[i], b[i + 1], b[i + 2]) > 140 && Math.abs(b[i + 2] - b[i + 1]) < 22) stillBright++;
        }
      }
      bandError.push({ frame, count, error: error / count });
      if (paper > 0) shelf.push({ frame, paper, stillBright });
    }
    const light = [];
    for (let frame = 227; frame <= 252; frame++) {
      const pixels = await window.readMaster(frame, [0, 0, 384, 216]);
      let sum = 0;
      for (let i = 0; i < pixels.length; i += 4) sum += .213 * pixels[i] + .715 * pixels[i + 1] + .072 * pixels[i + 2];
      light.push(sum / (pixels.length / 4));
    }
    return { bandError, shelf, light };
  });

  for (const { frame, count, error } of values.bandError) {
    assert.ok(count > 150 && error < 13, `the orange band changes at original frame ${frame} (${error.toFixed(1)} levels)`);
  }
  assert.equal(values.shelf.length, 4);
  for (const { frame, paper, stillBright } of values.shelf) {
    assert.ok(paper > 35 && stillBright <= paper * .025,
      `old shelf on the hair at original frame ${frame}: ${stillBright} of ${paper} light pixels remain`);
  }
  const step = Math.max(...values.light.slice(1).map((v, i) => Math.abs(v - values.light[i])));
  assert.ok(step < 2.5, `the whole room changes by ${step.toFixed(1)} levels in one switch frame`);
});

test('the two doorway shots contain the artwork and figurines from the interactive computer room', async t => {
  const samples = await sampleEntry(t, async () => {
    const photograph = new Image();
    photograph.src = 'assets/radio-desk-day.webp';
    await photograph.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const features = {
      leftUpper: [201, 83, 51, 66], leftLower: [128, 185, 56, 48],
      rightUpper: [580, 41, 55, 69], rightLower: [631, 155, 49, 67],
      gold: [110, 242, 72, 100], white: [635, 249, 65, 62],
      leftOfChair: [214, 361, 22, 20], rightOfChair: [564, 359, 22, 23],
      keys: [302, 375, 78, 26], controller: [688, 381, 28, 24],
      caseStack: [758, 378, 28, 20], headboard: [730, 265, 54, 20], pillow: [759, 345, 32, 22],
    };
    // Camera correspondence for unobstructed features, in the complete 796 × 466 desk photograph.
    const shots = [
      [189, [0.42741, 0.00165, 315.84435, -68.72133], ['gold', 'white']],
      // The walking character partly covers the upper-left frame in this exposure.
      [224, [.4448, .0010, 308.59, -3.33], ['leftLower', 'gold', 'white']],
      [248, [.4819, .0018, 294.58, 10.81], ['leftUpper', 'leftLower', 'rightUpper', 'rightLower', 'gold', 'white']],
      [254, [.51089, .00091, 282.78, 16.42], ['caseStack', 'headboard', 'pillow']],
      [261, [.55963, .00577, 262.16, 24.03], ['keys']],
      // These two pieces of the desk are exposed alongside the curved chair back as the glove lands.
      [275, [.69423, .00600, 208.645, 17.033], ['leftOfChair']],
      [283, [.73053, .00702, 194.162, 7.761], ['rightOfChair']],
      // Use the filmed front edge of the desk as the vertical reference while the performer sits.
      [300, [.81062, .00579, 162.778, -2.251], ['leftUpper', 'rightUpper', 'rightLower']],
      [303, [.83285, .00549, 153.49, -6.04], ['rightLower', 'controller', 'caseStack', 'headboard', 'pillow']],
      [306, [.85611, .00509, 143.514, -9.860], ['leftUpper', 'rightUpper', 'rightLower']],
      [310, [.88882, .00462, 129.466, -14.446], ['leftUpper', 'rightUpper', 'rightLower']],
      // Exposed details on both sides of the seated performer must track one uniform desk photograph.
      [317, [.94790, .00465, 104.77, -18.37], ['white', 'controller', 'caseStack', 'headboard', 'pillow']],
      [323, [1.01853, .00428, 76.57, -18.62], ['rightLower', 'controller', 'caseStack', 'headboard', 'pillow']],
      [337, [1.18178, .00047, 8.61, -13.76], ['keys', 'controller', 'caseStack', 'headboard', 'pillow']],
      [646, [.4303, .0020, 310.63, 22.19], ['leftUpper', 'leftLower', 'rightUpper', 'rightLower', 'gold', 'white']],
      [658, [.4300, .0018, 310.44, 16.89], ['leftUpper', 'leftLower', 'rightUpper', 'rightLower', 'gold', 'white']],
      // His head passes in front of the upper-right print as he turns.
      [661, [.4295, .0019, 310.59, 15.01], ['leftUpper', 'leftLower', 'rightLower', 'gold', 'white']],
    ];
    const luma = (rgba, i) => .21 * rgba[i] + .72 * rgba[i + 1] + .07 * rgba[i + 2];
    const results = [];
    for (const [frame, [scale, tilt, left, top], visible] of shots) {
      ctx.setTransform(scale, tilt, -tilt, scale, left, top);
      ctx.drawImage(photograph, 0, 0, 796, 466);
      for (const name of visible) {
        const [x, y, width, height] = features[name];
        const rect = [Math.ceil(scale * x - tilt * y + left + 1), Math.ceil(tilt * x + scale * y + top + 1),
          Math.floor(width * scale) - 2, Math.floor(height * scale) - 2];
        const expected = ctx.getImageData(...rect).data;
        const actual = await window.readMaster(frame, rect);
        let a = 0, b = 0, aa = 0, bb = 0, ab = 0;
        for (let i = 0; i < actual.length; i += 4) {
          const u = luma(expected, i), v = luma(actual, i);
          a += u; b += v; aa += u * u; bb += v * v; ab += u * v;
        }
        const n = actual.length / 4;
        const score = (ab - a * b / n) / Math.sqrt((aa - a * a / n) * (bb - b * b / n));
        results.push({ frame, name, score });
      }
    }
    return results;
  }, 960);
  const mismatches = samples.filter(({ score }) => !(score > .78));
  assert.deepEqual(mismatches, [], 'visible frames and figures must match the same complete desk photograph');
});

test('the backward visor stays clear of the door and the performer’s forehead', async t => {
  const samples = await sampleEntry(t, async () => {
    function orangeFraction(rgba) {
      let count = 0;
      for (let i = 0; i < rgba.length; i += 4) {
        const red = rgba[i];
        if (red > 42 && red - rgba[i + 1] > 13 && red - rgba[i + 2] > 11) count++;
      }
      return count / (rgba.length / 4);
    }
    const closeup = [], forehead = [];
    for (let frame = 603; frame < 630; frame++) {
      closeup.push(orangeFraction(await window.readMaster(frame, [0, 0, 432, 122])));
    }
    for (let frame = 630; frame <= 656; frame++) {
      // Follow the narrow strip above his eyebrows as he steps towards the camera.
      const y = Math.round(40 - 20 * Math.min(1, (frame - 630) / 20));
      forehead.push(orangeFraction(await window.readMaster(frame, [433, y, 80, 17])));
    }
    return { closeup, forehead };
  }, 960);
  for (const [offset, fraction] of samples.closeup.entries()) {
    assert.ok(fraction < .005, `a visor projects across the door at frame ${603 + offset}`);
  }
  for (const [offset, fraction] of samples.forehead.entries()) {
    assert.ok(fraction < .09, `a visor crosses the hair at frame ${630 + offset}`);
  }
});

test('the red print is removed above the filmed bed as the entry door swings past', async t => {
  const samples = await sampleEntry(t, async () => {
    const original = await window.readClip('assets/story/radio-room-entry-4s.mp4');
    const captionRect = [716, 145, 71, 34];
    function letteringDetail(pixels) {
      // A letter crosses a scanline several times. The long headboard edge also crosses this crop.
      const width = captionRect[2], height = captionRect[3];
      const luma = i => .213 * pixels[i] + .715 * pixels[i + 1] + .072 * pixels[i + 2];
      let squares = 0;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width - 2; x++) {
          const i = 4 * (y * width + x);
          squares += (luma(i + 8) - luma(i)) ** 2;
        }
      }
      return Math.sqrt(squares / ((width - 2) * height));
    }
    const values = [];
    for (let frame = 258; frame <= 262; frame++) {
      // The red wall print and the blue duvet are separate surfaces behind the door.
      const poster = await window.readMaster(frame, [715, 69, 75, 115]);
      const bed = await window.readMaster(frame, [737, 281, 32, 37]);
      let red = 0, teal = 0;
      for (let i = 0; i < poster.length; i += 4) {
        if (poster[i] - poster[i + 2] > 9 && poster[i] - poster[i + 1] > 13) red++;
      }
      for (let i = 0; i < bed.length; i += 4) {
        if (bed[i + 1] - bed[i] > 6 && bed[i + 2] - bed[i] > 16) teal++;
      }
      // The door clears the white lettering on the print after frame 258.
      let caption = 0, originalCaption = 0;
      if (frame > 258) {
        caption = letteringDetail(await window.readMaster(frame, captionRect));
        originalCaption = letteringDetail(await original(frame - 152, captionRect));
      }
      values.push({ frame, red: red / (poster.length / 4), teal: teal / (bed.length / 4), caption, originalCaption });
    }
    return values;
  }, 960);
  for (const { frame, red, teal, caption, originalCaption } of samples) {
    assert.ok(red < .08, `old red wall print visible at frame ${frame} (${red.toFixed(2)})`);
    if (frame > 258) {
      assert.ok(originalCaption > 4, `the original lettering must be visible in the sampled region at frame ${frame}`);
      assert.ok(caption < 1.6, `the print’s lettering remains visible at frame ${frame} (${caption.toFixed(2)})`);
    }
    assert.ok(teal > .10, `the bed disappears at frame ${frame} (${teal.toFixed(2)})`);
  }
});

test('the left tabletop follows a single straight edge up to the front rail', async t => {
  const errors = await sampleEntry(t, async () => {
    const [left, top, width, height] = [245, 226, 48, 40];
    const pixels = await window.readMaster(261, [left, top, width, height]);
    const result = [];
    for (let y = top; y < top + height; y++) {
      // Two points on the marked edge registered to the 960 × 540 frame.
      const x = 279.71 + (y - 222.75) * (262.87 - 279.71) / (269.14 - 222.75);
      const start = Math.round(x) - 6;
      const row = Array.from({ length: 13 }, (_, k) => {
        const pos = 4 * ((y - top) * width + start + k - left);
        return [pixels[pos], pixels[pos + 1], pixels[pos + 2]];
      });
      const mean = colors => [0, 1, 2].map(channel =>
        colors.reduce((sum, rgb) => sum + rgb[channel], 0) / colors.length);
      const wall = mean(row.slice(0, 3));
      const direction = mean(row.slice(-3)).map((channel, i) => channel - wall[i]);
      const lengthSquared = direction.reduce((sum, channel) => sum + channel * channel, 0);
      if (lengthSquared < 36) continue;
      const ramp = row.map(rgb => rgb.reduce((sum, c, i) => sum + (c - wall[i]) * direction[i], 0) / lengthSquared);
      const crossings = [];
      for (let k = 0; k < ramp.length - 1; k++) {
        if (ramp[k] <= .5 && ramp[k + 1] > .5) crossings.push(k + (.5 - ramp[k]) / (ramp[k + 1] - ramp[k]));
      }
      if (crossings.length === 1) result.push(Math.abs(start + crossings[0] - x));
    }
    return result.sort((a, b) => a - b);
  }, 960);
  assert.ok(errors.length >= 32, 'the desk must have one visible edge through the marked span');
  assert.ok(errors[Math.floor(errors.length / 2)] < 1.2, 'the front corner sticks past the tabletop');
});
