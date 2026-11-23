import { build } from 'esbuild';
import { readFile, writeFile, readdir } from 'node:fs/promises';
await build({entryPoints:['src/lanyard/header.jsx'], outfile:'dist/badge.js', bundle:true, minify:true, jsx:'automatic', globalName:'PlayroomBadge', loader:{'.png':'dataurl'}, define:{'process.env.NODE_ENV':'"production"'}});
const read = file => readFile(file,'utf8');
const image = async file => `data:${file.endsWith('.mp4') ? 'video/mp4' : `image/${file.split('.').pop()}`};base64,${(await readFile(file)).toString('base64')}`;
let html = await read('index.html');
for (const file of ['style.css','workflow.css','arcade.css','orbit.css','radio.css','dist/badge.css']) {
  let css = await read(file);
  for (const [,path] of [...css.matchAll(/url\((assets\/[^)]+)\)/g)]) css = css.replaceAll(path, await image(path));
  const attrs = file === 'arcade.css' ? ' id="arcade-theme"' : '';
  html = html.replace(`<link rel="stylesheet" href="${file}"${attrs}>`, () => `<style${attrs}>${css}</style>`);
}
for (const [,path] of [...html.matchAll(/src="(assets\/[^" ]+)"/g)]) html=html.replaceAll(path,await image(path));
const assets = {};
for(const file of await readdir('assets',{recursive:true})) {
  if (/(?:-cart\.png|-front\.png|^recaps\/.*\.webp)$/.test(file)) assets[`assets/${file}`] = await image(`assets/${file}`);
}
for (const file of ['dist/badge.js','workflow.js','radio-door.js','app.js']) {
  const js = (file==='app.js' ? `window.playroomAssets=${JSON.stringify(assets)};\n` : '') + await read(file);
  html = html.replace(`<script src="${file}"></script>`, () => `<script>${js.replace(/<\/script/gi,'<\\/script')}</script>`);
}
await writeFile('portfolio-single.html',html);
