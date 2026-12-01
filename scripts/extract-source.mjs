import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let acorn;
try {
  acorn = require('internal/deps/acorn/acorn/dist/acorn');
} catch {
  throw new Error('Run: node --expose-internals scripts/extract-source.mjs');
}
const { parse } = acorn;
const project = fileURLToPath(new URL('..', import.meta.url));
const site = join(project, 'site');
const source = join(project, 'src');
const chunksPath = '_next/static/chunks';

const appModules = {
  23341: 'pages/error',
  24839: 'pages/global-error',
  60149: 'pages/entry-flow',
  78140: 'pages/jobs',
  42418: 'pages/job-detail',
  14690: 'pages/invites',
  70771: 'pages/shifts',
  90883: 'pages/shift-detail',
  57945: 'pages/messages',
  7606: 'pages/me',
  99526: 'pages/me-sections',
  53325: 'pages/employer',
  21299: 'pages/disputes',
  42235: 'components/app-shell',
  33384: 'components/job-card',
  25778: 'components/ui',
  49998: 'components/error-fallback',
  12694: 'state/demo-store',
};
const dataNames = {
  r: 'jobs',
  a: 'shifts',
  n: 'invitations',
  s: 'messages',
  o: 'wallet',
  d: 'profile',
  l: 'applicants',
  m: 'disputes',
};
const sourceMetadata = /^(?:data-source-|data-element-type$|data-line-number$|data-real-|data-injected-source$)/;

const hash = (value) => createHash('sha256').update(value).digest('hex');

function write(file, content) {
  const path = join(source, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  return { file, hash: hash(content) };
}

function parseCode(code) {
  return parse(code, { ecmaVersion: 'latest', sourceType: 'module' });
}

function propertyName(property) {
  return property.key?.name ?? property.key?.value ?? '';
}

function formatJavaScript(code) {
  const ast = parseCode(code);
  const boundaries = new Map();
  const line = (offset, change = 0) => {
    boundaries.set(offset, (boundaries.get(offset) ?? 0) + change);
  };

  function group(node, children, multiline) {
    if (!multiline || !children.length) return;
    line(node.start + 1, 1);
    line(node.end - 1, -1);
    for (const [index, child] of children.entries()) {
      if (!child || !index) continue;
      const previous = children[index - 1];
      if (sourceMetadata.test(propertyName(child)) && sourceMetadata.test(propertyName(previous))) {
        continue;
      }
      line(child.start);
    }
  }

  function visit(node) {
    if (!node?.type) return;
    if (node.type === 'BlockStatement') group(node, node.body, true);
    if (node.type === 'ObjectExpression') {
      group(node, node.properties, node.end - node.start > 100);
    }
    if (node.type === 'ArrayExpression') {
      group(node, node.elements, node.end - node.start > 140);
    }
    if (node.type === 'VariableDeclaration' && node.declarations.length > 1) {
      for (const declaration of node.declarations.slice(1)) {
        if (declaration.end - declaration.start > 140) line(declaration.start);
      }
    }
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) value.forEach(visit);
      else if (value?.type) visit(value);
    }
  }
  visit(ast);

  let cursor = 0;
  let indent = 0;
  let output = '';
  for (const [offset, change] of [...boundaries].sort(([left], [right]) => left - right)) {
    output += code.slice(cursor, offset).trimEnd();
    indent += change;
    output += '\n' + '  '.repeat(Math.max(0, indent));
    cursor = offset;
    while (code[cursor] === ' ') cursor += 1;
  }
  output += code.slice(cursor);
  parseCode(output);
  return output.trimEnd() + '\n';
}

function formatCSS(css) {
  let depth = 0;
  let parens = 0;
  let quote = '';
  let comment = false;
  let escaped = false;
  let result = '';
  const newline = () => {
    result = result.trimEnd() + '\n' + '  '.repeat(depth);
  };
  for (let index = 0; index < css.length; index += 1) {
    const value = css[index];
    if (escaped) {
      result += value;
      escaped = false;
      continue;
    }
    if (comment) {
      result += value;
      if (value === '/' && css[index - 1] === '*') comment = false;
      continue;
    }
    if (value === '/' && css[index + 1] === '*') comment = true;
    if (value === '\\') escaped = true;
    if (quote) {
      result += value;
      if (value === quote) quote = '';
      continue;
    }
    if (value === '"' || value === "'") quote = value;
    if (!comment && !quote) {
      if (value === '(' || value === '[') parens += 1;
      if (value === ')' || value === ']') parens -= 1;
      if (!parens && value === '}') {
        depth -= 1;
        newline();
        result += value;
        newline();
        continue;
      }
    }
    result += value;
    if (!comment && !quote && !parens && value === '{') {
      depth += 1;
      newline();
    }
    if (!comment && !quote && !parens && value === ';') newline();
  }
  return result.trim() + '\n';
}

function extractData(factory, node, chunk) {
  const declaration = node.body.body.find((statement) =>
    statement.type === 'VariableDeclaration' &&
    Object.keys(dataNames).every((key) => statement.declarations.some(
      (item) => item.id.name === key && ['ObjectExpression', 'ArrayExpression'].includes(item.init.type),
    )),
  );
  if (!declaration) throw new Error('Demo data declarations could not be located.');
  const data = [];
  const edits = [];
  for (const value of declaration.declarations) {
    const key = dataNames[value.id.name];
    if (!key) continue;
    const original = chunk.slice(value.init.start, value.init.end);
    data.push({ name: key, ...write(`data/${key}.js`, formatJavaScript(`export default ${original};`)) });
    edits.push({
      start: value.init.start - node.start,
      end: value.init.end - node.start,
      text: `__YOUBAN_DATA__("${key}")`,
    });
  }
  for (const edit of edits.reverse()) {
    factory = factory.slice(0, edit.start) + edit.text + factory.slice(edit.end);
  }
  return { factory, data };
}

const files = readdirSync(join(site, chunksPath)).sort();
const manifest = { version: 1, scripts: [], styles: [] };
const modules = new Map();

for (const file of files.filter((name) => name.endsWith('.js'))) {
  const chunkFile = `${chunksPath}/${file}`;
  const input = readFileSync(join(site, chunkFile), 'utf8');
  const replacements = [];
  for (const statement of parseCode(input).body) {
    const modulesArray = statement.expression?.arguments?.[0]?.elements;
    if (!modulesArray) continue;
    let ids = [];
    for (const item of modulesArray.slice(1)) {
      if (item.type === 'Literal') {
        ids.push(item.value);
        continue;
      }
      const id = ids.find((value) => value in appModules);
      ids = [];
      if (!id) continue;
      const filename = `${appModules[id]}.js`;
      const factoryCode = input.slice(item.start, item.end);
      let module = modules.get(id);
      if (!module) {
        const { factory, data } = id === 12694
          ? extractData(factoryCode, item, input)
          : { factory: factoryCode, data: [] };
        const originalPath = [...factoryCode.matchAll(/src\/(?:components|app|lib)\/[-./()\w]+?\.tsx?/g)][0]?.[0];
        const comment = originalPath ? `// Compiled module from ${originalPath}.\n` : '';
        const formatted = formatJavaScript(`export default ${factory};`);
        module = { ...write(filename, comment + formatted), data };
        modules.set(id, module);
      }
      replacements.push({ ...module, start: item.start, end: item.end });
    }
  }
  if (replacements.length) {
    manifest.scripts.push({ chunk: chunkFile, hash: hash(input), replacements });
  }
}

for (const file of files.filter((name) => name.endsWith('.css'))) {
  const chunk = `${chunksPath}/${file}`;
  const input = readFileSync(join(site, chunk), 'utf8');
  const theme = input.match(/:root\{[^}]+}/);
  if (theme) {
    const variables = write('styles/theme.css', formatCSS(theme[0]));
    const remaining = input.replace(theme[0], '/* YOUBAN_THEME */');
    manifest.styles.push({
      chunk, hash: hash(input), theme: variables,
      source: write('styles/app.css', formatCSS(remaining)),
    });
  } else {
    manifest.styles.push({
      chunk, hash: hash(input),
      source: write(`styles/${file}`, formatCSS(input)),
    });
  }
}

write('manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(`Extracted ${modules.size} application modules and ${manifest.styles.length} stylesheets.`);
