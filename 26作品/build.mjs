import { build } from 'esbuild';
import { readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { renderCaseCovers } from './scripts/render-case-covers.mjs';

await build({
  entryPoints: ['src/lanyard/scene.jsx'], outfile: 'dist/badge-scene.js', bundle: true,
  minify: true, jsx: 'automatic', globalName: 'PlayroomScene',
  define: { 'process.env.NODE_ENV': '"production"' },
});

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

await rename('dist/badge-scene.css', 'dist/badge.css');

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
  markup = markup.replace(/ srcset="[^"]+ [0-9]+w,[^"]+"/g, '');
  const paths = markup.matchAll(/\s(?:src|href|poster|data-poster|data-src|data-work|data-rest|data-cursor-src)="(assets\/[^" ]+)"/g);
  for (const [, path] of paths) markup = markup.replaceAll(path, await asset(path.split('?')[0]));
  return markup;
}

async function embeddedCss(file) {
  let css = await read(file);
  for (const [, path] of [...css.matchAll(/url\((assets\/[^)]+)\)/g)]) css = css.replaceAll(path, await asset(path.split('?')[0]));
  return css;
}

const detailPages = {
  'jogg-home': 'cases/jogg-home-opening.html',
  'chanjing-app-home': 'chanjing-home.html',
  'chanjing-web-create': 'chanjing-community.html',
  'chanjing-web-ppt': 'chanjing-ppt.html',
};

async function readDetailPage(file) {
  const article = (await read(file)).match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0];
  if (!article) throw Error(`Missing case article in ${file}`);
  return article;
}

const chanjingUrl = 'https://www.chanjing.cc/community/';
const caseGroups = [
  { name: '蝉镜 APP', theme: 'app', device: 'phone', liveUrls: [chanjingUrl], cases: [
    ['chanjing-app-home', '首页改版'],
  ] },
  { name: '蝉镜 Web', theme: 'studio', device: 'laptop', liveUrls: [chanjingUrl], cases: [
    ['chanjing-web-create', 'AI创作'],
    ['chanjing-web-ppt', 'PPT 转视频'],
  ] },
  { name: 'Jogg Web', theme: 'jogg', device: 'laptop', liveUrls: ['https://app.jogg.ai', 'https://www.jogg.ai/'], cases: [
    ['jogg-home', '首页改版'],
  ] },
  { name: '蝉圈圈网页', theme: 'circle', device: 'laptop', liveUrls: ['https://ai.kolkoc.com/#/'], cases: [
    ['chanquanquan-landing', '落地页'],
  ] },
];
const visuals = JSON.parse(await read('cases/visuals.json'));
const paths = JSON.parse(await read('cases/paths.json'));
const demos = JSON.parse(await read('cases/demos.json'));
const comparisons = JSON.parse(await read('cases/comparisons.json'));
const portrait = 'assets/recaps/portrait/';
const groups = await Promise.all(caseGroups.map(async ({ name, theme, device, liveUrls, cases }) => ({
  name,
  theme,
  works: await Promise.all(cases.map(async ([id, title, projectDevice = device]) => {
    const { headline, intro, role, sections, takeaway, reader, coverImage, deviceScreen, detailImages = [] } = JSON.parse(await read(`cases/${id}.json`));
    const usesReaderImage = !detailPages[id] && !detailImages.length && reader?.cover !== false;
    const demo = demos[id] && {
      ...demos[id],
      file: `${portrait}interactions/${id}.mp4`,
      poster: `${portrait}interactions/${id}.webp`,
    };
    const base = { id, title, group: name, theme, device: projectDevice, deviceScreen, reader, liveUrls, demo };
    if (reader?.layout === 'scroll-video') return { ...base, visuals: [], detailImages: [] };
    const screens = visuals[id].map(visual => ({ ...visual, file: portrait + visual.file }));
    const primaryPath = paths[id].map((key, index, path) => {
      const screen = screens.find(visual => visual.key === key);
      const nextKey = path[index + 1];
      const action = screen?.next?.find(transition => transition.to === nextKey)?.action;
      if (!screen || (nextKey && !action)) throw Error(`Invalid transition in ${id} at ${key}`);
      return { key, action };
    });
    return {
      ...base, headline, intro, role, sections, takeaway,
      comparison: comparisons[id],
      ...(usesReaderImage && { readerImage: coverImage ?? `${portrait}${id}-cover-white.webp` }),
      detailImages: detailImages.map(image => ({ ...image, file: portrait + image.file })),
      ...(detailPages[id] && { detailMarkup: await readDetailPage(detailPages[id]) }),
      visuals: screens,
      primaryPath,
    };
  })),
})));
const caseScript = 'dist/portfolio-cases.js';
await renderCaseCovers(groups.flatMap(group => group.works));
const caseData = `window.playroomCaseGroups = ${JSON.stringify(groups)};\n`;
await publish(caseScript, caseData);

// Strip preview cache keys before replacing local links with embedded assets.
let html = (await read('index.html')).replace(/((?:href|src)="[\w/-]+\.(?:css|js))\?v=[\w-]+"/g, '$1"');
const sceneSource = await read('dist/badge-scene.js');
html = html.replace(' data-scene="dist/badge-scene.js"', '');
html = html.replace('<script src="dist/badge.js">', () => '<script>' + sceneSource.replace(/<\/script/gi,'<\\/script') + '</script><script src="dist/badge.js">');
const portfolioType = await embeddedCss('typography.css');
const embedType = page => page.replace('<link rel="stylesheet" href="typography.css">', () => `<style>${portfolioType}</style>`);
html = embedType(html);
for (const file of ['image-preview.css','jogg-gallery.css','style.css','cinema-wide.css','workflow.css','workflow-access.css','radio.css','dist/badge.css','cases.css','chanjing-home.css','chanjing-community.css','chanjing-ppt.css','ai-showcase.css','site-mode.css','project-directory.css','keyring-cursor.css','preview-dismiss.css']) {
  const css = await embeddedCss(file);
  html = html.replace(`<link rel="stylesheet" href="${file}">`, () => `<style>${css}</style>`);
}
// The offline file already contains the full-size films.
html = html.replace(/ data-mobile-src="[^"]+"/g, '');
html = await embedPageAssets(html);
let resumePage = embedType(await embedPageAssets(await read('resume.html')));
for (const file of ['image-preview.css', 'site-mode.css', 'resume.css', 'preview-dismiss.css']) {
  const css = await embeddedCss(file);
  resumePage = resumePage.replace(`<link rel="stylesheet" href="${file}">`, () => `<style>${css}</style>`);
}
const previewScript = await read('image-preview.js');
resumePage = resumePage.replace('<script src="image-preview.js"></script>', () => `<script>${previewScript}</script>`);
const resumeScript = await read('resume.js');
resumePage = resumePage.replace('<script src="resume.js"></script>', () => `<script>${resumeScript}</script>`);
// Supply the same sheet document to the offline iframe without fetching any files.
const resumeSource = JSON.stringify(resumePage.replace('rel="up" href="index.html"', 'rel="up" href="?"')).replaceAll('<', '\\u003c');
html = html.replace('class="brand" href="resume.html"', 'class="brand" href="?resume"');
html = html.replace('</head>', () => `<script type="application/json" id="embedded-resume">${resumeSource}</script></head>`);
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
      for (const [, path] of work.detailMarkup.replace(/ srcset="[^"]+ [0-9]+w,[^"]+"/g, '').matchAll(/(?:src|srcset|poster)="(assets\/[^" ]+)"/g)) files.push(path);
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
for (const file of ['dist/badge.js','workflow-access.js','workflow.js','radio-door.js',caseScript,'chanjing-home.js','chanjing-community.js','chanjing-ppt.js','project-directory.js','keyring-cursor.js','image-preview.js','ai-gallery.js','jogg-gallery.js','app.js']) {
  const js = (file==='app.js' ? `window.playroomAssets=${JSON.stringify(assets)};\n` : '') + (file === caseScript ? caseData : await read(file));
  html = html.replace(`<script src="${file}"></script>`, () => `<script>${js.replace(/<\/script/gi,'<\\/script')}</script>`);
}
await publish('portfolio-single.html',html);
