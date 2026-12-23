import { catalog } from './workbench-data.mjs';
import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import { marked } from 'marked';
import { scenicSearchText, scenicText } from '../src/workbench/scenic-content.js';

const { pages: records, menu, features } = await catalog();
const pages = new Map();
const featureIds = features.flatMap((group) => group.items.map((item) => item.id));
assert.deepEqual(
  featureIds.sort(),
  Object.keys(records)
    .filter((id) => id === 'features' || id.startsWith('features/'))
    .sort()
);
assert.deepEqual(
  menu.flatMap((group) => group.items.map((item) => item.id)).sort(),
  Object.keys(records)
    .filter((id) => id === 'mcp' || id.startsWith('mcp/'))
    .sort()
);
assert.ok(
  menu.some(
    (group) => group.name === '任务' && group.items.some((item) => item.id === 'mcp/tools/query_user_tasks')
  )
);
assert.match(records['mcp/01-快速接入'], /hotel_manager/);
assert.ok(records['mcp/tools/atomic_record_catalog']);
assert.equal(scenicText('优化预警\n新增记事台账\n调整绩效分析\n更新通知'), '优化预警\n更新通知');
for (const [id, markdown] of Object.entries(records)) {
  assert.doesNotMatch(
    scenicSearchText(id, markdown),
    /[纪记]事|台[账帐]|绩效|薪酬|扣分|加分|atomic_record_/i,
    id
  );
  assert.match(markdown, /^# .+\n/, id);
  if (id !== 'mcp' && !id.startsWith('mcp/'))
    assert.doesNotMatch(
      id + markdown,
      /酒店|前台|客房|房号|门店|店长|入住|退房|hotel|\/workbench-docs-center/i,
      id
    );
  const links = [];
  const anchors = new Set();
  marked.parse(markdown, {
    walkTokens(token) {
      if (token.type === 'link') links.push(token.href);
      if (token.type === 'heading') anchors.add(token.text.toLowerCase().replace(/\s+/g, '-'));
    },
  });
  pages.set(id, { links, anchors });
}

let count = 0;
for (const [id, page] of pages) {
  for (const link of page.links) {
    if (link === '../' || link.startsWith('https://')) continue;
    if (/^\.\/[^/\\]+\.pdf$/.test(link)) {
      const file = await stat('public/workbench/docs/' + link.slice(2));
      assert.ok(file.isFile() && file.size > 0, id + ' → ' + link);
      continue;
    }
    const [path, anchor] = (link.startsWith('#/') ? link.slice(2) : id + link).split('#');
    const dest = pages.get(path);
    assert.ok(dest, id + ' → ' + link);
    if (anchor) assert.ok(dest.anchors.has(anchor), id + ' → ' + link);
    count++;
  }
}
for (const id of [
  'guide',
  'features',
  'app',
  'admin',
  'mcp',
  'examples',
  'help',
  'help/04-更新日志',
  'api-reference',
  'onboarding',
]) {
  assert.ok(pages.has(id), id);
}
console.log('景区文档检查通过，共 %d 篇，%d 个内部链接。', pages.size, count);
