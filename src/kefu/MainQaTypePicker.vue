<template>
  <div ref="root" class="mainqa-type-picker">
    <button
      class="mainqa-type-picker__trigger"
      type="button"
      aria-haspopup="listbox"
      :aria-expanded="open"
      aria-label="选择推荐类型"
      @click.stop="open = !open"
    >
      <span>{{ selected }}</span>
      <i aria-hidden="true"></i>
    </button>
    <Teleport to="body">
      <Transition name="mainqa-picker-menu">
        <div
          v-if="open"
          ref="menu"
          class="mainqa-type-picker__menu"
          :style="menuStyle"
          role="listbox"
          aria-label="推荐类型"
        >
          <button
            v-for="type in options"
            :key="type"
            class="mainqa-type-picker__option"
            :class="{ 'is-selected': selected === type }"
            type="button"
            role="option"
            :aria-selected="selected === type"
            @click.stop="choose(type)"
          >{{ type }}</button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{ types?: string[] }>()
const emit = defineEmits<{ change: [type: string] }>()
const root = ref<HTMLElement | null>(null)
const menu = ref<HTMLElement | null>(null)
const open = ref(false)
const selected = ref('全部')
const menuStyle = ref<Record<string, string>>({})
const options = computed(() => ['全部', ...new Set((props.types || []).filter(Boolean))])

function choose(type: string) {
  selected.value = type
  open.value = false
  emit('change', type)
}

function closeOnOutsidePointer(event: PointerEvent) {
  const target = event.target as Node
  if (!root.value?.contains(target) && !menu.value?.contains(target)) open.value = false
}

function updateMenuPosition() {
  if (!open.value || !root.value) return
  const rect = root.value.getBoundingClientRect()
  const estimatedHeight = Math.min(options.value.length * 34 + 10, 220)
  const openUpward = window.innerHeight - rect.bottom < estimatedHeight + 12 && rect.top > estimatedHeight
  menuStyle.value = {
    right: `${Math.max(8, window.innerWidth - rect.right)}px`,
    ...(openUpward
      ? { bottom: `${Math.max(8, window.innerHeight - rect.top + 7)}px`, top: 'auto' }
      : { top: `${Math.max(8, rect.bottom + 7)}px`, bottom: 'auto' })
  }
}

watch(options, (values) => {
  if (!values.includes(selected.value)) choose('全部')
})
watch(open, async (visible) => {
  if (!visible) return
  await nextTick()
  updateMenuPosition()
})
onMounted(() => {
  document.addEventListener('pointerdown', closeOnOutsidePointer)
  window.addEventListener('resize', updateMenuPosition)
  window.addEventListener('scroll', updateMenuPosition, true)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeOnOutsidePointer)
  window.removeEventListener('resize', updateMenuPosition)
  window.removeEventListener('scroll', updateMenuPosition, true)
})
</script>

<style scoped>
.mainqa-type-picker {
  position: relative;
  z-index: 8;
  flex: none;
  margin-left: auto;
}

.mainqa-type-picker__trigger {
  display: inline-flex !important;
  align-items: center;
  gap: 5px;
  margin: 0;
  border: 1px solid rgba(61, 104, 208, .19) !important;
  border-radius: 999px !important;
  padding: 6px 10px !important;
  color: #3562c9 !important;
  background: rgba(255, 255, 255, .72) !important;
  box-shadow: none !important;
  font-size: 12px !important;
  font-weight: 400;
  line-height: 1.2 !important;
  white-space: nowrap;
}

.mainqa-type-picker__trigger i {
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: translateY(-2px) rotate(45deg);
  transition: transform .18s ease;
}

.mainqa-type-picker__trigger[aria-expanded='true'] i {
  transform: translateY(2px) rotate(225deg);
}

.mainqa-type-picker__menu {
  position: fixed;
  z-index: 2147483647;
  box-sizing: border-box;
  min-width: 104px;
  max-height: 220px;
  overflow-y: auto;
  padding: 5px;
  border: 1px solid rgba(99, 126, 178, .13);
  border-radius: 12px;
  background: rgba(255, 255, 255, .96);
  box-shadow: 0 12px 30px rgba(45, 71, 124, .18);
  backdrop-filter: blur(18px) saturate(1.2);
  -webkit-backdrop-filter: blur(18px) saturate(1.2);
}

.mainqa-type-picker__option {
  display: block !important;
  width: 100%;
  margin: 0;
  border: 0 !important;
  border-radius: 8px !important;
  padding: 7px 9px !important;
  color: #52627e !important;
  background: transparent !important;
  box-shadow: none !important;
  font-size: 12px !important;
  text-align: left;
  white-space: nowrap;
}

.mainqa-type-picker__option.is-selected {
  color: #187fe5 !important;
  background: #edf6ff !important;
  font-weight: 700;
}

.mainqa-picker-menu-enter-active,
.mainqa-picker-menu-leave-active {
  transition: opacity .16s ease, transform .16s ease;
  transform-origin: right bottom;
}
.mainqa-picker-menu-enter-from,
.mainqa-picker-menu-leave-to {
  opacity: 0;
  transform: translateY(4px) scale(.97);
}
</style>
