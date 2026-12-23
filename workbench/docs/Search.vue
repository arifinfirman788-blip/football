<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { Search, X } from 'lucide';
import { Icon } from '../../src/workbench/ui';
import { pages, sections, suggestions } from './catalog';

const props = defineProps<{ includeMcpRecords: boolean }>();
const dialog = ref<HTMLDialogElement>();
const input = ref<HTMLInputElement>();
const query = ref('');
const active = ref(0);
const labels = new Map(sections.map(([id, label]) => [id, label]));
const results = computed(() => {
  const term = query.value.trim().toLowerCase();
  if (!term) return [];
  const scope = props.includeMcpRecords ? 'search' : 'scenic';
  return pages.value
    .filter((page) => page[scope].keywords.includes(term))
    .map((page) => {
      const title = page.title.toLowerCase();
      const index = page[scope].keywords.indexOf(term);
      const start = Math.max(0, index - 24);
      return {
        ...page,
        score: title === term ? 2 : Number(title.includes(term)),
        excerpt: page[scope].text.slice(start, index + term.length + 55),
      };
    })
    .sort((a, b) => b.score - a.score);
});
watch(query, () => {
  active.value = 0;
  if (dialog.value) dialog.value.scrollTop = 0;
});
function open() {
  query.value = '';
  dialog.value?.showModal();
  input.value?.focus();
}
function shortcut(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    open();
  }
}
async function move(offset: number) {
  const count = results.value.length;
  if (!count) return;
  active.value = (active.value + offset + count) % count;
  await nextTick();
  dialog.value?.querySelector('.selected')?.scrollIntoView({ block: 'nearest' });
}
function select() {
  const page = results.value[active.value];
  if (page) {
    location.hash = '/' + page.id;
    dialog.value?.close();
  }
}
onMounted(() => window.addEventListener('keydown', shortcut));
onUnmounted(() => window.removeEventListener('keydown', shortcut));
const shortcutKey = navigator.platform.includes('Mac') ? '⌘K' : 'Ctrl K';
</script>
<template>
  <button class="search-trigger" aria-label="搜索文档" @click="open">
    <Icon :nodes="Search" :size="18" />搜索 <kbd>{{ shortcutKey }}</kbd>
  </button>
  <dialog ref="dialog" class="search" aria-label="搜索文档" @click.self="dialog?.close()">
    <div class="search-field">
      <Icon :nodes="Search" :size="20" />
      <input
        type="search"
        ref="input"
        v-model="query"
        aria-label="输入搜索关键词"
        placeholder="搜索文档"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.enter.prevent="select"
      />
      <button @click="dialog?.close()" aria-label="关闭搜索"><Icon :nodes="X" :size="20" /></button>
    </div>
    <div class="results">
      <p v-if="!query.trim()">常用搜索</p>
      <button
        v-for="word in query.trim() ? [] : ['安装', ...suggestions, '更新日志']"
        :key="word"
        @click="
          query = word;
          input?.focus();
        "
      >
        {{ word }}
      </button>
      <p v-if="query.trim()" role="status">
        {{ results.length ? '找到 ' + results.length + ' 篇文档' : '未找到相关文档，请换个关键词' }}
      </p>
      <a
        v-for="(page, i) in results"
        :key="page.id"
        :href="'#/' + page.id"
        :class="{ selected: active === i }"
        @click="dialog?.close()"
      >
        <strong>{{ page.title }}</strong> · {{ labels.get(page.section) }}
        <small>{{ page.excerpt }}</small>
      </a>
    </div>
  </dialog>
</template>
