import { readFile, realpath, stat } from 'node:fs/promises';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { basename, extname, isAbsolute, join, relative, sep } from 'node:path';
import { parseArgs } from 'node:util';

const mimeTypes = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.otf': 'font/otf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const { values } = parseArgs({ options: { port: { type: 'string', short: 'p' } } });
const portOption = values.port ?? process.env.PORT ?? '4173';
const port = Number(portOption);
if (!/^\d+$/.test(portOption) || port > 65535) {
  throw new Error('Use a port number from 0 to 65535.');
}

const siteRoot = await realpath(new URL('../dist/', import.meta.url));

async function findFile(candidates) {
  for (const name of candidates) {
    try {
      const file = await realpath(join(siteRoot, name));
      const childPath = relative(siteRoot, file);
      if (childPath === '..' || childPath.startsWith(`..${sep}`) || isAbsolute(childPath)) {
        continue;
      }
      if ((await stat(file)).isFile()) return { file, name };
    } catch (error) {
      if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
    }
  }
}

function reply(request, response, status, contentType, content, headers = {}) {
  response.writeHead(status, {
    'Content-Type': contentType,
    'Content-Length': Buffer.byteLength(content),
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  response.end(request.method === 'HEAD' ? undefined : content);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    reply(request, response, 405, mimeTypes['.txt'], 'Method not allowed', { Allow: 'GET, HEAD' });
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(request.url.split('?', 1)[0]);
  } catch {
    reply(request, response, 400, mimeTypes['.txt'], 'Invalid path');
    return;
  }
  if (!pathname.startsWith('/') || pathname.startsWith('//') || /[\\:\u0000-\u001f]/.test(pathname)
    || pathname.split('/').some((part) => part === '..' || part === '.')) {
    reply(request, response, 400, mimeTypes['.txt'], 'Invalid path');
    return;
  }

  const route = pathname.slice(1).replace(/\/+$/, '');
  const query = new URL(request.url, 'http://127.0.0.1').searchParams;
  const rsc = request.headers.rsc === '1' || query.has('_rsc');
  const segment = request.headers['next-router-segment-prefetch'];
  const candidates = [];

  if (rsc && !route.endsWith('.txt')) {
    if (typeof segment === 'string' && /^(?:\/[!\w$@-]+)*$/.test(segment)) {
      // Next's static export flattens the segment key into the filename.
      candidates.push(join(route, `__next${segment.replaceAll('/', '.')}.txt`));
    } else {
      candidates.push(join(route, 'index.txt'), join(route, '__next._full.txt'));
      if (route) candidates.push(`${route}.txt`);
    }
  } else {
    if (route && !pathname.endsWith('/')) candidates.push(route);
    candidates.push(join(route, 'index.html'));
    if (route && !extname(route)) candidates.push(`${route}.html`);
  }

  try {
    const match = await findFile(candidates);
    if (match) {
      const extension = extname(match.name).toLowerCase();
      const isFlight = extension === '.txt' && (rsc || basename(match.name).startsWith('__next.'));
      const contentType = isFlight
        ? 'text/x-component'
        : (mimeTypes[extension] ?? 'application/octet-stream');
      reply(request, response, 200, contentType, await readFile(match.file), {
        Vary: 'RSC, Next-Router-Segment-Prefetch',
      });
      return;
    }
    const notFound = rsc ? undefined : await findFile(['404.html']);
    if (notFound) {
      reply(request, response, 404, mimeTypes['.html'], await readFile(notFound.file));
    } else {
      reply(request, response, 404, mimeTypes['.txt'], 'Page not found');
    }
  } catch (error) {
    console.error(error.message);
    reply(request, response, 500, mimeTypes['.txt'], 'Unable to read this file');
  }
});

const listening = once(server, 'listening');
server.listen(port, '127.0.0.1');
await listening;
console.log(`Youban preview: http://127.0.0.1:${server.address().port}`);
