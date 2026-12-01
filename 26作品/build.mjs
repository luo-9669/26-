import { build } from 'esbuild';
import { readFile, readdir, writeFile } from 'node:fs/promises';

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
const assetTypes = { mp4: 'video/mp4', svg: 'image/svg+xml', otf: 'font/otf', ttf: 'font/ttf', woff2: 'font/woff2' };
const asset = async file => {
  const extension = file.split('.').at(-1);
  return `data:${assetTypes[extension] ?? `image/${extension}`};base64,${(await readFile(file)).toString('base64')}`;
};

const detailPages = {
  'chanjing-app-home': 'chanjing-home.html',
  'chanjing-web-create': 'chanjing-community.html',
};

async function readDetailPage(file) {
  const article = (await read(file)).match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0];
  if (!article) throw Error(`Missing case article in ${file}`);
  return article;
}

const caseGroups = [
  { name: '蝉镜 APP', theme: 'app', cases: [
    ['chanjing-app-home', '首页改版'],
    ['chanjing-app-talk', '口播改版'],
  ] },
  { name: '蝉镜 Web', theme: 'studio', cases: [
    ['chanjing-web-create', 'AI 创作板块'],
    ['chanjing-web-ppt', 'PPT 转视频'],
  ] },
  { name: 'Jogg Web', theme: 'jogg', cases: [
    ['jogg-home', '首页改版'],
    ['jogg-mobile', '首页移动适配'],
    ['jogg-avatar', '造人流程改版'],
  ] },
  { name: '蝉圈圈网页', theme: 'circle', cases: [
    ['chanquanquan-landing', '落地页'],
  ] },
];
const visuals = JSON.parse(await read('cases/visuals.json'));
const paths = JSON.parse(await read('cases/paths.json'));
const demos = JSON.parse(await read('cases/demos.json'));
const comparisons = JSON.parse(await read('cases/comparisons.json'));
const portrait = 'assets/recaps/portrait/';
const groups = await Promise.all(caseGroups.map(async ({ name, theme, cases }) => ({
  name,
  theme,
  works: await Promise.all(cases.map(async ([id, title]) => {
    const { headline, intro, role, sections, takeaway, reader, preview, coverImage, detailImages = [] } = JSON.parse(await read(`cases/${id}.json`));
    const cartridge = preview ?? id;
    const cover = preview ? `${preview}-cover.webp` : (detailImages[0]?.file ?? `${id}-cover-white.webp`);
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
      id, title, group: name, theme, headline, intro, role, sections, takeaway, reader,
      comparison: comparisons[id],
      front: `${portrait}${cartridge}-front.png`,
      cover: coverImage ?? portrait + cover,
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
await writeFile(caseScript, `window.playroomCaseGroups = ${JSON.stringify(groups)};\n`);

// Strip preview cache keys before replacing local links with embedded assets.
let html = (await read('index.html')).replace(/((?:href|src)="[\w/-]+\.(?:css|js))\?v=[\w-]+"/g, '$1"');
for (const file of ['style.css','workflow.css','radio.css','dist/badge.css','cases.css','chanjing-home.css','chanjing-community.css','ai-showcase.css','site-mode.css','project-directory.css']) {
  let css = await read(file);
  for (const [,path] of [...css.matchAll(/url\((assets\/[^)]+)\)/g)]) css = css.replaceAll(path, await asset(path));
  html = html.replace(`<link rel="stylesheet" href="${file}">`, () => `<style>${css}</style>`);
}
for (const [,path] of html.matchAll(/\s(?:src|href|data-src|data-cursor-src)="(assets\/[^" ]+)"/g)) {
  html = html.replaceAll(path, await asset(path));
}
const assets = {};
for (const { works } of groups) {
  for (const work of works) {
    const files = [
      work.front, work.cover,
      ...work.visuals.map(visual => visual.file),
      ...work.detailImages.map(image => image.file),
    ];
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
for (const file of ['dist/badge.js','workflow.js','radio-door.js',caseScript,'chanjing-home.js','chanjing-community.js','project-directory.js','app.js']) {
  const js = (file==='app.js' ? `window.playroomAssets=${JSON.stringify(assets)};\n` : '') + await read(file);
  html = html.replace(`<script src="${file}"></script>`, () => `<script>${js.replace(/<\/script/gi,'<\\/script')}</script>`);
}
await writeFile('portfolio-single.html',html);
