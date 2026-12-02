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
    prefixed = prefixed
      .replaceAll('"/favicon.ico"', `"${basePath}/favicon.ico"`)
      .replaceAll("'/favicon.ico'", `'${basePath}/favicon.ico'`)
      .replaceAll('href="/"', `href="${basePath}/"`)
      .replaceAll("href='/'", `href='${basePath}/'`)
      .replaceAll('src="/"', `src="${basePath}/"`)
      .replaceAll("src='/'", `src='${basePath}/'`)
      .replace(new RegExp(`url\\((\\/)(?!\\/|${basePath.slice(1)}\\/)`, 'g'), `url(${basePath}$1`);
    writeFileSync(path, prefixed);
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
