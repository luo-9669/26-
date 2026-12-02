import { build } from 'esbuild';
import { readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { renderCaseCovers } from './scripts/render-case-covers.mjs';

await build({
  entryPoints: ['src/lanyard/header.jsx'],
  outfile: 'dist/badge.js',
  bundle: true,
  minify: true,
  jsx: 'automatic',
  globalName: 'PlayroomBadge',
  loader: { '.png': 'dataurl', '.webp': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
});

const read = file => readFile(file,'utf8');
async function publish(file, content) {
  const temporary = file + '.' + process.pid + '.tmp';
  await writeFile(temporary, content);
  await rename(temporary, file);
}
const assetTypes = { jpg: 'image/jpeg', mp4: 'video/mp4', svg: 'image/svg+xml', otf: 'font/otf', ttf: 'font/ttf', woff2: 'font/woff2', zip: 'application/zip' };
const asset = async file => {
  const extension = file.split('.').at(-1);
  return `data:${assetTypes[extension] ?? `image/${extension}`};base64,${(await readFile(file)).toString('base64')}`;
};

async function embedPageAssets(markup) {
  const paths = markup.matchAll(/\s(?:src|href|poster|data-src|data-cursor-src)="(assets\/[^" ]+)"/g);
  for (const [, path] of paths) markup = markup.replaceAll(path, await asset(path));
  return markup;
}

async function embeddedCss(file) {
  let css = await read(file);
  for (const [, path] of [...css.matchAll(/url\((assets\/[^)]+)\)/g)]) css = css.replaceAll(path, await asset(path));
  return css;
}

const detailPages = {
  'chanjing-app-home': 'chanjing-home.html',
  'chanjing-web-create': 'chanjing-community.html',
  'chanjing-web-ppt': 'chanjing-ppt.html',
};

async function readDetailPage(file) {
  const article = (await read(file)).match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0];
  if (!article) throw Error(`Missing case article in ${file}`);
  return article;
}

const caseGroups = [
  { name: '蝉镜 APP', theme: 'app', device: 'phone', cases: [
    ['chanjing-app-home', '首页改版'],
    ['chanjing-app-talk', '口播改版'],
  ] },
  { name: '蝉镜 Web', theme: 'studio', device: 'laptop', cases: [
    ['chanjing-web-create', 'AI创作'],
    ['chanjing-web-ppt', 'PPT 转视频'],
  ] },
  { name: 'Jogg Web', theme: 'jogg', device: 'laptop', cases: [
    ['jogg-home', '首页改版'],
    ['jogg-mobile', '首页移动适配', 'phone'],
    ['jogg-avatar', '造人流程改版'],
  ] },
  { name: '蝉圈圈网页', theme: 'circle', device: 'laptop', cases: [
    ['chanquanquan-landing', '落地页'],
  ] },
];
const visuals = JSON.parse(await read('cases/visuals.json'));
const paths = JSON.parse(await read('cases/paths.json'));
const demos = JSON.parse(await read('cases/demos.json'));
const comparisons = JSON.parse(await read('cases/comparisons.json'));
const portrait = 'assets/recaps/portrait/';
const groups = await Promise.all(caseGroups.map(async ({ name, theme, device, cases }) => ({
  name,
  theme,
  works: await Promise.all(cases.map(async ([id, title, projectDevice = device]) => {
    const { headline, intro, role, sections, takeaway, reader, coverImage, deviceScreen, detailImages = [] } = JSON.parse(await read(`cases/${id}.json`));
    const usesReaderImage = !detailPages[id] && !detailImages.length && reader?.cover !== false;
    const demo = demos[id];
    const screens = visuals[id].map(visual => ({ ...visual, file: portrait + visual.file }));
    const primaryPath = paths[id].map((key, index, path) => {
      const screen = screens.find(visual => visual.key === key);
      const nextKey = path[index + 1];
      const action = screen?.next?.find(transition => transition.to === nextKey)?.action;
      if (!screen || (nextKey && !action)) throw Error(`Invalid transition in ${id} at ${key}`);
      return { key, action };
    });
    return {
      id, title, group: name, theme, device: projectDevice, deviceScreen, headline, intro, role, sections, takeaway, reader,
      comparison: comparisons[id],
      ...(usesReaderImage && { readerImage: coverImage ?? `${portrait}${id}-cover-white.webp` }),
      detailImages: detailImages.map(image => ({ ...image, file: portrait + image.file })),
      ...(detailPages[id] && { detailMarkup: await readDetailPage(detailPages[id]) }),
      visuals: screens,
      primaryPath,
      demo: demo && {
        ...demo,
        file: `${portrait}interactions/${id}.mp4`,
        poster: `${portrait}interactions/${id}.webp`,
      },
    };
  })),
})));
const caseScript = 'dist/portfolio-cases.js';
await renderCaseCovers(groups.flatMap(group => group.works));
const caseData = `window.playroomCaseGroups = ${JSON.stringify(groups)};\n`;
await publish(caseScript, caseData);

const [accessCss, accessJs] = await Promise.all([read('workflow-access.css'), read('workflow-access.js')]);
function embedAccessDialog(markup) {
  return markup
    .replace(/<link rel="stylesheet" href="workflow-access\.css(?:\?v=[\w-]+)?">/, () => `<style>${accessCss}</style>`)
    .replace('<script src="workflow-access.js"></script>', () => `<script>${accessJs}</script>`);
}

// Strip preview cache keys before replacing local links with embedded assets.
let html = (await read('index.html')).replace(/((?:href|src)="[\w/-]+\.(?:css|js))\?v=[\w-]+"/g, '$1"');
html = embedAccessDialog(html);
for (const file of ['style.css','workflow.css','radio.css','dist/badge.css','cases.css','chanjing-home.css','chanjing-community.css','chanjing-ppt.css','ai-showcase.css','site-mode.css','project-directory.css','keyring-cursor.css']) {
  const css = await embeddedCss(file);
  html = html.replace(`<link rel="stylesheet" href="${file}">`, () => `<style>${css}</style>`);
}
html = await embedPageAssets(html);
const skillFile = 'workflow-skill-files.html';
const campaignFile = 'jogg-black-friday.html';
const campaignBundle = 'dist/jogg-black-friday.js';
await build({ entryPoints: ['jogg-black-friday.js'], outfile: campaignBundle, bundle: true, minify: true, format: 'iife' });
const [campaignMarkup, campaignCss, campaignJs] = await Promise.all([
  read(campaignFile).then(embedPageAssets), embeddedCss('jogg-black-friday.css'), read(campaignBundle),
]);
const campaignPage = campaignMarkup
  .replace('<link rel="stylesheet" href="jogg-black-friday.css">', () => `<style>${campaignCss}</style>`)
  .replace(`<script src="${campaignBundle}"></script>`, () => `<script>${campaignJs}</script>`);
html = html.replace(`data-page-src="${campaignFile}"`, () => `data-page-src="data:text/html;charset=utf-8;base64,${Buffer.from(campaignPage).toString('base64')}"`);
const skillPage = embedAccessDialog(await embedPageAssets(await read(skillFile)));
html = html.replace(`data-skill-src="${skillFile}"`, `data-skill-src="data:text/html;charset=utf-8;base64,${Buffer.from(skillPage).toString('base64')}"`);
const assets = {};
for (const { works } of groups) {
  for (const work of works) {
    const files = [
      work.front, work.cover,
      ...work.visuals.map(visual => visual.file),
      ...work.detailImages.map(image => image.file),
    ];
    if (work.readerImage) files.push(work.readerImage);
    if (work.deviceScreen) files.push(work.deviceScreen);
    if (work.detailMarkup) {
      for (const [, path] of work.detailMarkup.matchAll(/(?:src|srcset|poster)="(assets\/[^" ]+)"/g)) files.push(path);
    }
    if (work.demo) files.push(work.demo.file, work.demo.poster);
    for (const file of files) {
      if (!assets[file]) assets[file] = await asset(file);
    }
  }
}
const directoryArt = 'assets/project-directory/art';
for (const entry of await readdir(directoryArt, { withFileTypes: true })) {
  if (!entry.isFile() || entry.name.startsWith('.')) continue;
  const file = directoryArt + '/' + entry.name;
  assets[file] = await asset(file);
}
for (const file of ['dist/badge.js','workflow.js','radio-door.js',caseScript,'chanjing-home.js','chanjing-community.js','chanjing-ppt.js','project-directory.js','keyring-cursor.js','ai-gallery.js','app.js']) {
  const js = (file==='app.js' ? `window.playroomAssets=${JSON.stringify(assets)};\n` : '') + (file === caseScript ? caseData : await read(file));
  html = html.replace(`<script src="${file}"></script>`, () => `<script>${js.replace(/<\/script/gi,'<\\/script')}</script>`);
}
await publish('portfolio-single.html',html);
