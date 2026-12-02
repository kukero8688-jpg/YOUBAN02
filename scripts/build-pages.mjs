import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = resolve(fileURLToPath(new URL('..', import.meta.url)));
const source = join(project, 'dist');
const output = join(project, 'dist-pages');
const basePath = process.env.PAGES_BASE_PATH ?? '/YOUBAN_APP';
const cacheKey = process.env.PAGES_CACHE_KEY ?? process.env.GITHUB_SHA ?? 'local';

rmSync(output, { recursive: true, force: true });
cpSync(source, output, { recursive: true });

function findRoutes(directory, relativePath = '') {
  const entries = readdirSync(directory);
  const routes = entries.includes('index.html') ? [relativePath ? `/${relativePath}` : ''] : [];
  for (const entry of entries) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) {
      routes.push(...findRoutes(path, relativePath ? `${relativePath}/${entry}` : entry));
    }
  }
  return routes.filter(Boolean).sort((a, b) => b.length - a.length);
}

const routes = findRoutes(output);

function updateStaticNavigation(html) {
  const navPattern = /<nav\b[^>]*aria-label="主要導覽"[^>]*>[\s\S]*?<\/nav>/;
  return html.replace(navPattern, (markup) => {
    const links = [...markup.matchAll(/<a\b([^>]*)>/g)];
    const selectedIndex = links.findIndex(([, attributes]) => attributes.includes('aria-current="page"'));
    if (selectedIndex < 0) return markup;

    const activeIndex = selectedIndex > 2 ? selectedIndex - 1 : selectedIndex;
    let updated = markup
      .replace(/<nav\b([^>]*)>/, (_, attributes) => {
        const navAttributes = attributes
          .replace(/\sclass="[^"]*"/, '')
          .replace(/\sdata-compact="[^"]*"/, '')
          .replace(/\sdata-has-active="[^"]*"/, '');
        return `<nav${navAttributes} class="nav-dock" data-compact="false" data-has-active="true">`;
      })
      .replace(/<ul\b([^>]*)>/, (_, attributes) => {
        const listAttributes = attributes.replace(/\sclass="[^"]*"/, '').replace(/\sstyle="[^"]*"/, '');
        return `<ul${listAttributes} class="nav-dock-list" style="--nav-active-index:${activeIndex}">`;
      })
      .replace(/<span\b(?=[^>]*class="absolute -bottom-0\.5 h-1 w-1 rounded-full bg-lime")[^>]*><\/span>/g, '')
      .replace(/<span\b(?=[^>]*class="absolute -right-2 -top-1 size-1\.5 rounded-full bg-flame")[^>]*><\/span>/g, '<span class="nav-dock-notification"></span>');

    let linkIndex = -1;
    updated = updated.replace(/<a\b([^>]*)>/g, (tag, attributes) => {
      linkIndex += 1;
      if (linkIndex === 2) return tag;

      const isActive = attributes.includes('aria-current="page"');
      const nextAttributes = attributes
        .replace(/\sclass="([^"]*)"/, (_, classes) => ` class="${classes} nav-dock-item"`)
        .replace(/\sdata-active="[^"]*"/, '');
      return `<a${nextAttributes} data-active="${isActive}">`;
    });

    return `${updated}<script>(()=>{const dock=document.querySelector('nav.nav-dock');const scroller=document.getElementById('main');if(!dock||!scroller)return;let previous=scroller.scrollTop;scroller.addEventListener('scroll',()=>{const current=scroller.scrollTop;const delta=current-previous;if(current<=4){dock.dataset.compact='false';previous=current}else if(Math.abs(delta)>=4){dock.dataset.compact=delta>0?'true':'false';previous=current}},{passive:true})})();</script>`;
  });
}

function rewrite(directory) {
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) {
      rewrite(path);
      continue;
    }

    if (!/\.(?:css|html|js|txt)$/.test(entry)) continue;
    let prefixed = readFileSync(path, 'utf8')
      .replaceAll('/_next/', `${basePath}/_next/`)
      .replaceAll('/images/', `${basePath}/images/`);
    if (entry.endsWith('.html')) {
      prefixed = prefixed.replace(
        new RegExp(`(href|src)=(["'])\\/(?!\\/|${basePath.slice(1)}\\/)`, 'g'),
        `$1=$2${basePath}/`,
      );
      prefixed = prefixed.replace(
        /((?:href|src)=["'][^"']*\/_next\/[^"'?]+)(["'])/g,
        (_, url, quote) => `${url}?v=${encodeURIComponent(cacheKey)}${quote}`,
      );
    }
    if (entry.endsWith('.html') || entry.endsWith('.txt')) {
      for (const route of routes) {
        prefixed = prefixed
          .replaceAll(`"${route}`, `"${basePath}${route}`)
          .replaceAll(`'${route}`, `'${basePath}${route}`);
      }
    }
    prefixed = prefixed
      .replaceAll('"/favicon.ico"', `"${basePath}/favicon.ico"`)
      .replaceAll("'/favicon.ico'", `'${basePath}/favicon.ico'`)
      .replaceAll('href="/"', `href="${basePath}/"`)
      .replaceAll("href='/'", `href='${basePath}/'`)
      .replaceAll('src="/"', `src="${basePath}/"`)
      .replaceAll("src='/'", `src='${basePath}/'`)
      .replace(new RegExp(`url\\((\\/)(?!\\/|${basePath.slice(1)}\\/)`, 'g'), `url(${basePath}$1`);
    writeFileSync(path, entry.endsWith('.html') ? updateStaticNavigation(prefixed) : prefixed);
  }
}

function configureNextBasePath(directory) {
  const chunks = join(directory, '_next', 'static', 'chunks');
  const prefix = JSON.stringify(basePath);
  let patched = false;

  for (const entry of readdirSync(chunks)) {
    if (!entry.endsWith('.js')) continue;
    const path = join(chunks, entry);
    let content = readFileSync(path, 'utf8');
    let changes = 0;

    content = content.replace('(0,n.addPathPrefix)(e,"")', () => {
      changes += 1;
      return `(0,n.addPathPrefix)(e,${prefix})`;
    });
    content = content.replace('(0,n.pathHasPrefix)(e,"")', () => {
      changes += 1;
      return `(0,n.pathHasPrefix)(e,${prefix})`;
    });

    const removeBasePathExport = content.indexOf('Object.defineProperty(r,"removeBasePath"');
    if (removeBasePathExport >= 0) {
      const identity = 'function n(e){return e}';
      const identityStart = content.lastIndexOf(identity, removeBasePathExport);
      if (identityStart >= 0 && removeBasePathExport - identityStart < 240) {
        content = content.slice(0, identityStart)
          + `function n(e){let t=${prefix};return e===t||e.startsWith(t+"/")?e.slice(t.length)||"/":e}`
          + content.slice(identityStart + identity.length);
        changes += 1;
      }
    }

    if (changes) {
      if (changes !== 3) throw new Error(`Unexpected Next.js base path helpers in ${entry}: ${changes}.`);
      writeFileSync(path, content);
      patched = true;
    }
  }

  if (!patched) throw new Error('Could not locate Next.js base path helpers in the static build.');
}

mkdirSync(output, { recursive: true });
rewrite(output);
configureNextBasePath(output);
const jobsUrl = `${basePath}/jobs/`;
writeFileSync(join(output, 'index.html'), `<!doctype html>
<html lang="zh-Hant">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="refresh" content="0;url=${jobsUrl}">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>有班</title>
  </head>
  <body>
    <script>location.replace(${JSON.stringify(jobsUrl)});</script>
    <a href="${jobsUrl}">進入找班</a>
  </body>
</html>
`);
console.log(`Prepared GitHub Pages site at ${output}${basePath}/`);
