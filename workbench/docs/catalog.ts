import { scenicSearchText } from '../../src/workbench/scenic-content.js';
import { computed, ref, shallowRef } from 'vue';

export const sections = [
  ['guide', '开始使用'],
  ['features', '功能指南'],
  ['app', '手机端'],
  ['admin', '管理端'],
  ['mcp', 'MCP 接入'],
  ['examples', '场景示例'],
  ['help', '帮助'],
  ['onboarding', '接入指引'],
  ['api-reference', 'API 参考'],
];

export const cards = [
  ['guide', '🚀', '安装与登录', '安装客户端，切换景区企业，完成第一次对话'],
  ['features', '📖', '功能指南', '能力中心、景区大屏、服务管理、景区海报、内容营销与外呼工作台'],
  ['examples', '🧩', '场景示例', '查看客流、跟进预警与留言、准备活动海报、设置定时任务'],
  ['help', '🛟', '帮助', '常见问题、故障恢复、更新指南与更新记录'],
];

type MenuGroup = {
  name: string;
  nested?: boolean;
  toggle?: boolean;
  items: { id: string; label: string }[];
};
type Catalog = {
  pages: Record<string, string>;
  menu: MenuGroup[];
  features: MenuGroup[];
  syncedAt: string;
  stale?: boolean;
};

function searchIndex(markdown: string) {
  const text = markdown
    .replace(/\]\([^)]+\)/g, ']')
    .replace(/[*#`\[\]\\|>]/g, '')
    .replace(/\s+/g, ' ');
  return { text, keywords: text.toLowerCase() };
}

function makePage([id, markdown]: [string, string]) {
  const title = markdown.split('\n', 1)[0].slice(2).replaceAll('\\_', '_');
  const section = id.split('/')[0];
  const scoped = scenicSearchText(id, markdown);
  const search = searchIndex(markdown);
  const scenic = scoped === markdown ? search : searchIndex(scoped);
  return { id, title, section, markdown, search, scenic };
}
export type Page = ReturnType<typeof makePage>;
export const pages = shallowRef<Page[]>([]);
export const byId = computed(() => new Map(pages.value.map((page) => [page.id, page])));
const features = shallowRef<MenuGroup[]>([]);
export const suggestions = computed(
  () => features.value.find((group) => group.name === '景区业务')?.items.map((item) => item.label) || []
);
const menu = shallowRef<MenuGroup[]>([]);
export const loading = ref(true);
export const failed = ref(false);
export const stale = ref('');

export async function loadCatalog() {
  loading.value = true;
  failed.value = false;
  try {
    const response = await fetch(import.meta.env.VITE_WORKBENCH_CATALOG_URL || './catalog.json', {
      cache: 'no-cache',
    });
    if (!response.ok) throw new Error('文档读取失败');
    const data: Catalog = await response.json();
    if (!data.pages.guide || !data.pages.mcp || !data.menu.length) throw new Error('缺少文档目录');
    menu.value = data.menu;
    features.value = data.features;
    pages.value = Object.entries(data.pages)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(makePage);
    stale.value = data.stale ? new Date(data.syncedAt).toLocaleString() : '';
  } catch {
    failed.value = true;
  } finally {
    loading.value = false;
  }
}

export function sidebar(section: string): MenuGroup[] {
  if (section === 'mcp') return menu.value;
  const items = pages.value
    .filter((p) => p.section === section)
    .map((p) => ({
      id: p.id,
      label: p.id === section ? '入门' : p.title.replace('（管理端）', ''),
    }));
  if (section === 'features') return features.value;
  return [{ name: byId.value.get(section)?.title || section, items }];
}
