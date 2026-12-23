import { mkdir, readdir, readFile, writeFile, rename } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { scenicText } from '../src/workbench/scenic-content.js';

const origin = 'https://hclaw.ymtcloud.com/workbench-docs-center/';
const cache = resolve('node_modules/.cache/workbench/source.json');
const output = resolve('football/workbench/docs/catalog.json');

function route(path) {
  return decodeURIComponent(path)
    .replace(/\.(md|html)$/, '')
    .replace(/\/index$|\/$/, '');
}

// 使用原站文章和侧栏的中文名称、分组、顺序，保留代码块及接口示例原文。
export function readSource(bundle, html) {
  const shared = {};
  const blocks = bundle.replaceAll('\r\n', '\n').split(/^---\nurl: \/workbench-docs-center\/(.+?)\n---\n/gm);
  for (let i = 1; i < blocks.length; i += 2) {
    const id = route(blocks[i]);
    if (
      !/^(mcp|api-reference)(\/|$)|^help\/(04-|05-)|^admin\/(02-|03-|04-|09-|10-)|^examples\/05-|^app\/03-/.test(
        id
      )
    )
      continue;
    const start = blocks[i + 1].search(/^# /m);
    if (start < 0) continue;
    let body = blocks[i + 1]
      .slice(start)
      .trim()
      .replace(/\]\(\/workbench-docs-center\/([^#)]*)(#[^)]*)?\)/g, (_, path, anchor = '') =>
        route(path) === 'workbench' ? '](../)' : '](#/' + route(path) + anchor + ')'
      );
    if (id.startsWith('api-reference')) body = body.replaceAll('酒店员工工作台', '景区员工工作台');
    if (id === 'help/04-更新日志') {
      body = body
        .replace(/^## 当前版本[：:]\s*/gm, '## 原站记录的版本 ')
        .replace(
          /^> 记录当前版本.*$/m,
          '> 以下为共用客户端的发布记录。可用功能取决于当前企业授权，最新安装包见[下载页](../)。'
        );
    }
    shared[id] = body + '\n';
  }
  const nav = html.match(/<aside class="rp-doc-layout__sidebar[^>]*>([\s\S]*?)<\/aside>/)?.[1] || '';
  const menu = [];
  for (const match of nav.matchAll(
    /rp-sidebar-section-header__left"><span>([^<]+)|<a href="\/workbench-docs-center\/(mcp\/[^"]+)" class="rp-sidebar-item[^>]*data-depth="(\d+)"[^>]*>.*?<span class="rp-doc">([^<]+)|rp-sidebar-item rp-sidebar-group".*?<span class="rp-doc">([^<]+)/gs
  )) {
    const [, heading, path, depth, label, group] = match;
    if (heading || group) menu.push({ name: heading || group, toggle: !!group, items: [] });
    else {
      const id = route(path);
      if (!shared[id]) throw new Error('MCP 目录缺少正文 ' + id);
      if (!menu.length) menu.push({ name: '', items: [] });
      if (match[0].includes('rp-sidebar-group')) menu.push({ name: label, toggle: true, items: [] });
      menu.at(-1).nested = Number(depth) > 0;
      menu.at(-1).items.push({ id, label });
    }
  }
  if (
    !shared['mcp'] ||
    !shared['help/04-更新日志'] ||
    !shared['api-reference'] ||
    !menu.some((g) => g.nested) ||
    Object.keys(shared).some(
      (id) => id.startsWith('mcp/') && !menu.some((g) => g.items.some((item) => item.id === id))
    )
  ) {
    throw new Error('原站文档或 MCP 目录不完整');
  }
  return { shared, menu, syncedAt: new Date().toISOString() };
}

async function download(path) {
  const response = await fetch(origin + path, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(path + ' HTTP ' + response.status);
  return response.text();
}

async function save(file, data) {
  await mkdir(dirname(file), { recursive: true });
  const tmp = file + '.' + process.pid + '.tmp';
  await writeFile(tmp, JSON.stringify(data));
  await rename(tmp, file);
}

// 功能目录、搜索推荐和下载页的快捷入口都从同一份使用指南提取。
export function featureGroups(markdown) {
  const groups = [{ name: '功能指南', items: [{ id: 'features', label: '入门' }] }];
  const seen = new Set();
  for (const line of markdown.split('\n')) {
    if (line.startsWith('## ')) groups.push({ name: line.slice(3), items: [] });
    for (const [, label, id] of line.matchAll(/\[([^\]]+)\]\(#\/(features\/[^)#]+)\)/g)) {
      if (!seen.has(id)) groups.at(-1).items.push({ id, label });
      seen.add(id);
    }
  }
  return groups;
}

async function summary() {
  const markdown = await readFile(resolve('workbench/docs/content/features/index.md'), 'utf8');
  return featureGroups(markdown).find((g) => g.name === '景区业务').items;
}

let last;
let pending;
async function sync() {
  try {
    const [bundle, html] = await Promise.all([download('llms-full.txt'), download('mcp/')]);
    const source = readSource(bundle, html);
    await save(cache, source).catch((error) => console.warn('文档缓存写入失败', error.message));
    return source;
  } catch (error) {
    console.warn('工作台文档同步失败，尝试使用上次同步的数据', error.message);
    const previous = await readFile(cache, 'utf8').catch(() => null);
    if (!previous) throw error;
    return { ...JSON.parse(previous), stale: true };
  }
}

export async function catalog() {
  if (!last || Date.now() - Date.parse(last.syncedAt) > 60000) {
    pending ??= sync().finally(() => {
      pending = undefined;
    });
    last = await pending;
  }
  const { shared, menu, stale, syncedAt } = last;
  // 通用文档随发布站更新。包含景区专属说明的页面由编辑稿覆盖。
  const pages = { ...shared };
  // 在读取缓存后处理，离线时也适用于之前同步过的日志。
  const log = 'help/04-更新日志';
  pages[log] = scenicText(pages[log]);
  const root = resolve('workbench/docs/content');
  for (const file of await readdir(root, { recursive: true })) {
    if (!file.endsWith('.md')) continue;
    const id = route(file.replaceAll('\\', '/'));
    if (id === 'mcp' || id.startsWith('mcp/')) continue;
    pages[id] = await readFile(resolve(root, file), 'utf8');
  }
  return { pages, menu, features: featureGroups(pages.features), syncedAt, stale };
}

// 仅开放同源只读数据，不转发浏览器凭据或任意目标 URL。
export function serveCatalog(req, res, next) {
  const path = req.url?.split('?')[0];
  if (!['/catalog.json', '/features.json'].includes(path) || req.method !== 'GET') return next();
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  const data = path === '/catalog.json' ? catalog() : summary();
  data
    .then((value) => res.end(JSON.stringify(value)))
    .catch((error) => {
      console.error(error);
      res.statusCode = 502;
      res.end(JSON.stringify({ error: '文档源暂不可用' }));
    });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes('--serve')) {
    const { createServer } = await import('node:http');
    createServer((req, res) => serveCatalog(req, res, () => res.writeHead(404).end())).listen(
      Number(process.env.PORT || 4186),
      '127.0.0.1'
    );
  } else {
    const data = await catalog();
    await save(output, data);
    await save(resolve(dirname(output), 'features.json'), await summary());
    console.log('工作台文档同步完成', Object.keys(data.pages).length, data.syncedAt);
  }
}
