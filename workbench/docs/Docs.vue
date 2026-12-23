<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import { Sun, Moon, Menu, List, Copy, ChevronLeft, ChevronRight } from 'lucide';
import { useTheme, Icon } from '../../src/workbench/ui';
import { useReleases, platforms } from '../../src/workbench/releases';
import logo from '../../src/workbench/scenic.svg';
import { cards, sections, sidebar, byId, loadCatalog, loading, failed, stale } from './catalog';
import { render } from './markdown';
import Search from './Search.vue';

const { dark, themeLabel, toggleTheme } = useTheme();
const route = ref(location.hash.slice(2));
const page = computed(() => byId.value.get(route.value));
const groups = computed(() => (page.value ? sidebar(page.value.section) : []));
const adjacent = computed(() => {
  const list = groups.value.flatMap((group) => group.items);
  const i = list.findIndex((item) => item.id === route.value);
  return [list[i - 1], list[i + 1]];
});
const article = computed(() => page.value && render(page.value));
const panel = ref('');
const active = ref('');
const copyStatus = ref('');
const isLog = computed(() => route.value === 'help/04-更新日志');
const { releases: versions, failed: versionFailed, loading: versionLoading, refresh } = useReleases();
const collapsed = ref(new Set<string>());
function toggle(name: string) {
  if (collapsed.value.has(name)) collapsed.value.delete(name);
  else collapsed.value.add(name);
}
const sideGroups = computed(() => {
  let parent = '';
  return groups.value.map((group) => {
    if (!group.nested) parent = group.toggle ? group.name : '';
    return { ...group, hidden: group.nested && collapsed.value.has(parent) };
  });
});
const doc = ref<HTMLElement>();
let headings: HTMLElement[] = [];
function track() {
  const atBottom =
    window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? headings[headings.length - 1]
    : headings.filter((el) => el.getBoundingClientRect().top <= 180).pop();
  active.value = current?.id || headings[0]?.id || '';
}
async function navigate() {
  let hash = location.hash;
  try {
    hash = decodeURIComponent(hash);
  } catch {
    /* 保留无法解码的地址，显示未找到页面 */
  }
  const [id, target] = hash.replace(/^#\/?/, '').split('#');
  route.value = id;
  panel.value = '';
  document.title = (page.value?.title || '使用说明中心') + ' · 景区员工工作台';
  if (isLog.value && (!target || !versions.value.length)) void refresh();
  if (!target) collapsed.value.clear();
  await nextTick();
  headings = Array.from(doc.value?.querySelectorAll<HTMLElement>('h2,h3') || []);
  document.querySelector('.side .current')?.scrollIntoView({ block: 'nearest' });
  document.querySelector('.tabs .current')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  const anchor = headings.find((el) => el.id === target);
  if (anchor) anchor.scrollIntoView();
  else window.scrollTo(0, 0);
  track();
}
function closePanel(event: KeyboardEvent) {
  if (event.key === 'Escape') panel.value = '';
}
async function reloadDocs() {
  await loadCatalog();
  await navigate();
}
onMounted(() => {
  void reloadDocs();
  window.addEventListener('hashchange', navigate);
  window.addEventListener('scroll', track, { passive: true });
  window.addEventListener('keydown', closePanel);
});
onUnmounted(() => {
  window.removeEventListener('hashchange', navigate);
  window.removeEventListener('scroll', track);
  window.removeEventListener('keydown', closePanel);
});
let feedback: number;
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.value = '已复制';
  } catch {
    copyStatus.value = '无法复制，请手动选取文字';
  }
  clearTimeout(feedback);
  feedback = window.setTimeout(() => (copyStatus.value = ''), 2000);
}
function articleClick(e: MouseEvent) {
  const el = e.target as HTMLElement;
  if (el.matches('.copy-code')) copy(el.nextElementSibling?.textContent || '');
}
</script>
<template>
  <div class="site" :class="{ dark }">
    <header class="mast">
      <div class="bar">
        <a class="brand" href="#/"><img :src="logo" alt="" width="30" height="30" />员工工作台</a>
        <Search :include-mcp-records="page?.section === 'mcp'" />
        <button class="theme" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
          <Icon :nodes="dark ? Moon : Sun" :size="18" />
        </button>
      </div>
      <nav class="tabs" aria-label="文档分类">
        <a href="../">工作台下载</a>
        <a
          v-for="[id, label] in sections.slice(0, 7)"
          :key="id"
          :class="{ current: page?.section === id }"
          :href="'#/' + id"
          >{{ label }}</a
        >
      </nav>
      <div class="mobile" v-if="page">
        <button @click="panel = panel === 'side' ? '' : 'side'"><Icon :nodes="Menu" :size="16" />菜单</button>
        <button @click="panel = panel === 'toc' ? '' : 'toc'"><Icon :nodes="List" :size="16" />目录</button>
      </div>
    </header>
    <div v-if="stale" class="sync">
      暂时无法连接文档源，显示 {{ stale }} 同步的内容。<button @click="reloadDocs">重试</button>
    </div>
    <main class="home" v-if="failed">
      文档加载失败，请检查网络。<button @click="reloadDocs">重新加载</button>
    </main>
    <main class="home" v-else-if="loading && route" role="status">正在加载文档…</main>
    <main v-else-if="!route" class="home">
      <section class="hero">
        <h1>员工工作台<span>使用说明中心</span></h1>
        <p>
          从第一次对话，到查看客流、处理预警、制作海报和安排定时任务。按景区工作台的操作步骤，快速找到所需功能。
        </p>
        <div class="actions">
          <a href="../">下载工作台</a><a href="#/guide">快速开始</a><a href="#/features">查看功能</a>
        </div>
      </section>
      <div class="cards">
        <a v-for="[id, icon, name, desc] in cards" :key="id" :href="'#/' + id">
          <span aria-hidden="true">{{ icon }}</span>
          <h2>{{ name }}</h2>
          <p>{{ desc }}</p>
        </a>
      </div>
    </main>
    <main v-else-if="page && article" class="layout">
      <button v-if="panel" class="scrim" @click="panel = ''" aria-label="关闭菜单"></button>
      <aside class="side" :class="{ open: panel === 'side' }" @click="panel = ''">
        <nav
          v-for="group in sideGroups"
          :key="group.name"
          v-show="!group.hidden"
          :class="{ nested: group.nested }"
        >
          <div v-if="group.toggle" class="disclosure">
            <a
              v-if="group.items.length"
              :href="'#/' + group.items[0].id"
              :class="{ current: group.items[0].id === route }"
              >{{ group.name }}</a
            >
            <button
              :aria-expanded="!collapsed.has(group.name)"
              :aria-label="group.name"
              @click.stop="toggle(group.name)"
            >
              <span v-if="!group.items.length">{{ group.name }}</span
              ><span>{{ collapsed.has(group.name) ? '›' : '⌄' }}</span>
            </button>
          </div>
          <template v-else>
            <strong v-if="group.name">{{ group.name }}</strong>
            <a
              v-for="item in group.items"
              :key="item.id"
              :class="{ current: item.id === route }"
              :href="'#/' + item.id"
              >{{ item.label }}</a
            >
          </template>
        </nav>
        <nav v-if="page.section !== 'mcp'">
          <strong>更多文档</strong>
          <a v-for="[id, label] in sections.slice(7)" :key="id" :href="'#/' + id">{{ label }}</a>
        </nav>
      </aside>
      <article>
        <div class="title">
          <h1>{{ page.title }}</h1>
          <button @click="copy(page.markdown)"><Icon :nodes="Copy" :size="14" />复制 Markdown</button>
        </div>
        <div class="releases" v-if="isLog">
          <a href="../">生产环境 · 下载工作台 ↗</a>
          <div v-for="(p, i) in platforms" :key="p.name">
            {{ p.name }} ·
            <template v-if="versions[i]"
              >v{{ versions[i].version }} · {{ versions[i].date }}
              <p v-if="versions[i].notes">{{ versions[i].notes }}</p>
            </template>
            <span v-else>{{ versionFailed[i] ? '读取失败' : versionLoading ? '正在读取…' : '未发布' }}</span>
          </div>
          <button v-if="versionFailed.some(Boolean)" @click="refresh">重新获取版本</button>
        </div>
        <div ref="doc" class="body" v-html="article.html" @click="articleClick"></div>
        <nav class="pager">
          <template v-for="(item, i) in adjacent" :key="i">
            <a v-if="item" :href="'#/' + item.id">
              <span
                ><Icon v-if="!i" :nodes="ChevronLeft" :size="14" />{{ i ? '下一页' : '上一页'
                }}<Icon v-if="i" :nodes="ChevronRight" :size="14"
              /></span>
              {{ item.label }} </a
            ><span v-else></span>
          </template>
        </nav>
      </article>
      <aside class="toc" :class="{ open: panel === 'toc' }" @click="panel = ''">
        <strong>目录</strong>
        <a
          v-for="heading in article.headings"
          :key="heading.id"
          :class="{ current: active === heading.id, sub: heading.sub }"
          :href="'#/' + route + '#' + heading.id"
          >{{ heading.text }}</a
        >
        <a v-if="!article.headings.length" :href="'#/' + route">{{ page.title }}</a>
      </aside>
    </main>
    <main v-else class="home">
      <h1>找不到这篇文档</h1>
      <a href="#/">返回文档中心</a>
    </main>
    <div role="status" v-if="copyStatus" class="feedback">{{ copyStatus }}</div>
  </div>
</template>
