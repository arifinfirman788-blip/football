import { computed, h, ref } from 'vue';
import type { IconNode } from 'lucide';

export const Icon = ({ nodes, size }: { nodes: IconNode; size: number }) =>
  h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': true,
    },
    nodes.map(([tag, attrs]) => h(tag, attrs))
  );

export function useTheme() {
  const themeKey = 'scenic-workbench-theme';
  const dark = ref(matchMedia('(prefers-color-scheme: dark)').matches);
  try {
    const saved = localStorage.getItem(themeKey);
    if (saved) dark.value = saved === 'dark';
  } catch {
    /* 受限浏览器沿用系统主题 */
  }
  const themeLabel = computed(() => (dark.value ? '切换浅色主题' : '切换深色主题'));
  function toggleTheme() {
    dark.value = !dark.value;
    try {
      localStorage.setItem(themeKey, dark.value ? 'dark' : 'light');
    } catch {
      /* 当前页面仍可切换主题 */
    }
  }

  return { dark, themeLabel, toggleTheme };
}
