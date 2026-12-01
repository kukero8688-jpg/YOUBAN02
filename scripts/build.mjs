import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const project = resolve(fileURLToPath(new URL('..', import.meta.url)));
const site = join(project, 'site');
const source = join(project, 'src');
const output = resolve(process.argv[2] ?? join(project, 'dist'));
const manifest = JSON.parse(readFileSync(join(source, 'manifest.json'), 'utf8'));

function contains(parent, child) {
  const route = relative(parent, child);
  return !isAbsolute(route) && route !== '..' && !route.startsWith(`..${sep}`);
}

if (contains(output, project) || [source, site].some((path) => contains(path, output))) {
  throw new Error('Choose a build destination outside the captured site and source folders.');
}

const hash = (value) => createHash('sha256').update(value).digest('hex');

function readSource(metadata) {
  const text = readFileSync(join(source, metadata.file), 'utf8');
  return { text, changed: hash(text) !== metadata.hash };
}

function readBase(metadata) {
  const text = readFileSync(join(site, metadata.chunk), 'utf8');
  if (hash(text) !== metadata.hash) {
    throw new Error(`Captured chunk changed: ${metadata.chunk}. Edit the matching file in src instead.`);
  }
  return text;
}

function defaultExpression(text, filename) {
  const prefix = /^(?:\s*\/\/[^\n]*\n)*\s*export\s+default\s+/;
  if (!prefix.test(text)) {
    throw new Error(`Expected an export default expression in ${filename}.`);
  }
  const expression = text.replace(prefix, '').trim().replace(/;$/, '');
  new Script(`(${expression}\n)`, { filename });
  return expression;
}

function applyJavaScript(metadata) {
  let result;
  for (const replacement of [...metadata.replacements].reverse()) {
    const module = readSource(replacement);
    const data = replacement.data.map((part) => ({ ...part, ...readSource(part) }));
    if (!module.changed && !data.some((part) => part.changed)) continue;

    let factory = defaultExpression(module.text, replacement.file);
    for (const part of data) {
      const marker = `__YOUBAN_DATA__("${part.name}")`;
      if (!factory.includes(marker)) {
        throw new Error(`Missing ${part.name} data reference in ${replacement.file}.`);
      }
      const expression = defaultExpression(part.text, part.file);
      factory = factory.replaceAll(marker, () => `(${expression}\n)`);
    }
    result ??= readBase(metadata);
    result = result.slice(0, replacement.start) + factory + result.slice(replacement.end);
  }
  if (result) new Script(result, { filename: metadata.chunk });
  return result;
}

function applyStyles(metadata) {
  const file = readSource(metadata.source);
  const theme = metadata.theme ? readSource(metadata.theme) : null;
  if (!file.changed && !theme?.changed) return undefined;
  readBase(metadata);
  if (!theme) return file.text;
  return file.text.replace('/* YOUBAN_THEME */', () => theme.text.trim());
}

const overrides = new Map();
for (const script of manifest.scripts) {
  const content = applyJavaScript(script);
  if (content !== undefined) overrides.set(script.chunk, content);
}
for (const style of manifest.styles) {
  const content = applyStyles(style);
  if (content !== undefined) overrides.set(style.chunk, content);
}

mkdirSync(output, { recursive: true });
cpSync(site, output, { recursive: true });
for (const [file, content] of overrides) {
  writeFileSync(join(output, file), content);
}

console.log(`Built ${output} with ${overrides.size} updated chunks.`);
