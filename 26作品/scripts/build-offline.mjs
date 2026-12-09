import { readFile, readdir } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';

const mimeTypes = {
  '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml',
  '.otf': 'font/otf', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.zip': 'application/zip',
};

async function dataUrl(file) {
  const extension = extname(file);
  const mime = mimeTypes[extension] ?? 'image/' + extension.slice(1);
  return 'data:' + mime + ';base64,' + (await readFile(file)).toString('base64');
}

// Replace matches from the source only. Embedded scripts and data URLs can be large.
async function replaceMatches(source, pattern, render) {
  const parts = [];
  let start = 0;
  for (const match of source.matchAll(pattern)) {
    parts.push(source.slice(start, match.index), await render(match));
    start = match.index + match[0].length;
  }
  parts.push(source.slice(start));
  return parts.join('');
}

function withoutResponsiveImages(markup) {
  return markup.replace(/ srcset="[^"]+ [0-9]+w,[^"]+"/g, '');
}

async function inlineMarkupAssets(markup) {
  const pattern = /(\s(?:src|href|poster|data-poster|data-src|data-work|data-rest|data-cursor-src)=")(assets\/[^" ]+)"/g;
  return replaceMatches(withoutResponsiveImages(markup), pattern, async ([, attribute, url]) =>
    attribute + await dataUrl(url.split('?')[0]) + '"');
}

async function inlineStylesheet(file) {
  const css = await readFile(file, 'utf8');
  const pattern = /url\((['"]?)((?:\.\.\/)*assets\/[^)'"]+)\1\)/g;
  return replaceMatches(css, pattern, async ([, , url]) =>
    'url(' + await dataUrl(join(dirname(file), url.split('?')[0])) + ')');
}

const scriptTag = code => '<script>' + code.replace(/<\/script/gi, '<\\/script') + '</script>';

async function inlinePage(markup) {
  const page = await inlineMarkupAssets(markup);
  // Each HTML entry defines its own stylesheet and classic-script execution order.
  const tags = /<link rel="stylesheet" href="([\w./-]+\.css)(?:\?[^"]*)?">|<script src="([\w./-]+\.js)(?:\?[^"]*)?"(?: data-scene="([\w./-]+\.js)")?><\/script>/g;
  return replaceMatches(page, tags, async ([, css, script, scene]) => {
    if (css) return '<style>' + await inlineStylesheet(css) + '</style>';
    const sceneTag = scene ? scriptTag(await readFile(scene, 'utf8')) : '';
    return sceneTag + scriptTag(await readFile(script, 'utf8'));
  });
}

async function caseAssets(groups) {
  const files = new Set();
  for (const { works } of groups) {
    for (const work of works) {
      files.add(work.front);
      files.add(work.cover);
      for (const visual of [...work.visuals, ...work.detailImages]) files.add(visual.file);
      if (work.readerImage) files.add(work.readerImage);
      if (work.deviceScreen) files.add(work.deviceScreen);
      if (work.demo) {
        files.add(work.demo.file);
        files.add(work.demo.poster);
      }
      const markup = withoutResponsiveImages(work.detailMarkup ?? '');
      for (const [, file] of markup.matchAll(/(?:src|srcset|poster)="(assets\/[^" ]+)"/g)) files.add(file);
    }
  }
  const directory = 'assets/project-directory/art';
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isFile() && !entry.name.startsWith('.')) files.add(directory + '/' + entry.name);
  }
  const assets = {};
  for (const file of files) assets[file] = await dataUrl(file);
  return assets;
}

export async function buildOfflineHtml(groups) {
  const campaignFile = 'jogg-black-friday.html';
  const campaignPage = await inlinePage(await readFile(campaignFile, 'utf8'));
  const resumePage = await inlinePage(await readFile('resume.html', 'utf8'));
  const resumeSource = JSON.stringify(resumePage.replace('rel="up" href="index.html"', 'rel="up" href="?"')).replaceAll('<', '\\u003c');

  let markup = await readFile('index.html', 'utf8');
  markup = markup.replace(/ data-mobile-src="[^"]+"/g, '');
  markup = markup.replace('class="brand" href="resume.html"', 'class="brand" href="?resume"');
  markup = markup.replace('data-page-src="' + campaignFile + '"', () =>
    'data-page-src="data:text/html;charset=utf-8;base64,' + Buffer.from(campaignPage).toString('base64') + '"');
  const html = await inlinePage(markup);
  const catalog = scriptTag('window.playroomAssets = ' + JSON.stringify(await caseAssets(groups)) + ';');
  return html.replace('</head>', () => '<script type="application/json" id="embedded-resume">' + resumeSource + '</script>' + catalog + '</head>');
}
