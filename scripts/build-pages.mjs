import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = resolve(fileURLToPath(new URL('..', import.meta.url)));
const source = join(project, 'dist');
const output = join(project, 'dist-pages');
const basePath = process.env.PAGES_BASE_PATH ?? '/YOUBAN_APP';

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
  return routes.sort((a, b) => b.length - a.length);
}

const routes = findRoutes(output).filter(Boolean);

function rewrite(directory) {
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) {
      rewrite(path);
      continue;
    }

    if (!/\.(?:css|html|js|txt)$/.test(entry)) continue;
    let prefixed = readFileSync(path, 'utf8').replaceAll('/_next/', `${basePath}/_next/`);
    for (const route of routes) {
      for (const quote of ['"', "'"]) {
        prefixed = prefixed.replaceAll(`${quote}${route}`, `${quote}${basePath}${route}`);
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
    writeFileSync(path, prefixed);
  }
}

mkdirSync(output, { recursive: true });
rewrite(output);
console.log(`Prepared GitHub Pages site at ${output}${basePath}/`);
