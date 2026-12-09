import { build } from 'esbuild';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { buildOfflineHtml } from './scripts/build-offline.mjs';
import { renderCaseCovers } from './scripts/render-case-covers.mjs';

await build({
  entryPoints: ['src/features/lanyard/scene.jsx'], outfile: 'dist/badge-scene.js', bundle: true,
  minify: true, jsx: 'automatic', globalName: 'PlayroomScene',
  define: { 'process.env.NODE_ENV': '"production"' },
});

await build({
  entryPoints: ['src/features/lanyard/header.jsx'],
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

await build({
  entryPoints: ['src/features/jogg-black-friday/jogg-black-friday.js'],
  outfile: 'dist/jogg-black-friday.js',
  bundle: true,
  minify: true,
  format: 'iife',
});

if (!process.argv.includes('--site-only')) {
  await publish('portfolio-single.html', await buildOfflineHtml(groups));
}
