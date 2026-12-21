<template>
  <svg
    class="itinerary-icon"
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="fill"
    fill-rule="evenodd"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <component v-for="([tag, attrs], index) in iconNode" :is="tag" :key="index" v-bind="attrs" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { icons } from 'lucide'

const props = withDefaults(defineProps<{
  name: string
  size?: number | string
  strokeWidth?: number | string
  fill?: string
  label?: string
}>(), {
  size: 16,
  strokeWidth: 2,
  fill: 'none',
  label: '',
})

const iconNode = computed(() => ((icons as Record<string, any>)[props.name] || icons.CircleHelp))
</script>

<style scoped>
.itinerary-icon {
  display: inline-block;
  flex: none;
  vertical-align: middle;
}
</style>
