import { readFile, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const report = JSON.parse(await readFile(join(root, 'capture-report.json'), 'utf8'));

function localFile(path) {
  return join(dist, path.replace(/^\/+/, ''));
}

for (const file of report.files) {
  const local = localFile(file);
  if (!(await stat(local)).isFile()) throw new Error(`Expected a file at ${file}`);
  if (extname(local) === '.js') {
    new Script(await readFile(local, 'utf8'), { filename: file });
  }
}

for (const route of report.routes) {
  const page = await readFile(localFile(`${route}index.html`), 'utf8');
  if (!/<title>[^<]+有班<\/title>/.test(page)) throw new Error(`Missing app title on ${route}`);

  const flight = await readFile(localFile(`${route}index.txt`), 'utf8');
  for (const content of [page, flight]) {
    const assets = new Set(content.match(/\/_next\/static\/[\w/.-]+\.(?:js|css|woff2)/g) ?? []);
    for (const asset of assets) {
      if (!(await stat(localFile(asset))).isFile()) {
        throw new Error(`Missing ${asset} needed by ${route}`);
      }
    }
  }
}

console.log(`Verified ${report.routes.length} route documents and ${report.files.length} static files.`);
