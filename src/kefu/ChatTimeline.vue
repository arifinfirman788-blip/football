<template>
  <div v-if="!entries.length || (entries.length === 1 && entries[0].key === 'idle-hint')" class="message ai">
    <div class="msg-avatar"><img :src="mascot" alt="黄小西"></div>
    <div class="msg-body">
      <div class="msg-meta"><span>黄小西</span><span>13:29</span></div>
      <div class="bubble">您好，我可以帮您查文旅订单、咨询景区门票/线路套餐/酒店民宿/文创特产，也可以了解会员积分或接入人工客服。</div>
    </div>
  </div>
  <template v-for="group in groupedEntries" :key="group.key">
    <section v-if="group.turnKey" class="qa-turn" :class="{ 'is-complete': completedTurns.has(group.turnKey) }" :data-qa-turn="group.turnKey">
      <HtmlVNode v-for="entry in group.entries" :key="entry.key" :entry-key="entry.key" :html="entry.html" />
    </section>
    <HtmlVNode v-else :entry-key="group.entries[0].key" :html="group.entries[0].html" />
  </template>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, shallowRef, type VNode } from 'vue'

type TimelineEntry = { key: string; html: string; turnKey?: string }

defineProps<{ mascot: string }>()

const entries = shallowRef<TimelineEntry[]>([])
const completedTurns = shallowRef(new Set<string>())
const groupedEntries = computed(() => entries.value.reduce<Array<{ key: string; turnKey?: string; entries: TimelineEntry[] }>>((groups, entry) => {
  const previous = groups.at(-1)
  if (entry.turnKey && previous?.turnKey === entry.turnKey) {
    previous.entries.push(entry)
    return groups
  }
  groups.push({ key: entry.turnKey || entry.key, turnKey: entry.turnKey, entries: [entry] })
  return groups
}, []))
let sequence = 0

function domNodeToVNode(node: Node, key?: string | number): VNode | string | null {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent || ''
  if (node.nodeType !== Node.ELEMENT_NODE) return null
  const element = node as Element
  const tag = element.tagName.toLowerCase()
  if (tag === 'script') return null
  const attrs: Record<string, unknown> = {}
  for (const attribute of [...element.attributes]) {
    const name = attribute.name === 'class' ? 'class' : attribute.name
    attrs[name] = attribute.value === '' ? true : attribute.value
  }
  if (key !== undefined) attrs.key = key
  const children = [...element.childNodes]
    .map((child, index) => domNodeToVNode(child, index))
    .filter((child): child is VNode | string => child !== null)
  return h(tag, attrs, children)
}

const HtmlVNode = defineComponent({
  name: 'ChatTimelineHtmlVNode',
  props: {
    html: { type: String, required: true },
    entryKey: { type: String, required: true }
  },
  setup(props) {
    return () => {
      const documentNode = new DOMParser().parseFromString(props.html, 'text/html')
      return [...documentNode.body.childNodes]
        .map((node, index) => {
          const vnode = domNodeToVNode(node, index)
          if (index === 0 && vnode && typeof vnode !== 'string') {
            vnode.props = { ...(vnode.props || {}), 'data-timeline-key': props.entryKey }
          }
          return vnode
        })
        .filter((node): node is VNode | string => node !== null)
    }
  }
})

function nextKey(prefix = 'message') {
  sequence += 1
  return `${prefix}-${Date.now()}-${sequence}`
}

function replace(nextEntries: TimelineEntry[]) {
  const current = new Map(entries.value.map((entry) => [entry.key, entry]))
  entries.value = nextEntries.map((entry) => {
    const existing = current.get(entry.key)
    return existing?.html === entry.html ? existing : { ...entry }
  })
}

function append(html: string, key = nextKey(), turnKey?: string) {
  entries.value = [...entries.value, { key, html, turnKey }]
  return key
}

function prepend(html: string, key = nextKey('status')) {
  entries.value = [{ key, html }, ...entries.value]
  return key
}

function update(key: string, html: string) {
  entries.value = entries.value.map((entry) => entry.key === key ? { ...entry, html } : entry)
}

function remove(key: string) {
  entries.value = entries.value.filter((entry) => entry.key !== key)
}

function removeContaining(fragment: string) {
  entries.value = entries.value.filter((entry) => !entry.html.includes(fragment))
}

function clear() {
  entries.value = []
  completedTurns.value = new Set()
}

function completeTurn(turnKey: string) {
  if (!turnKey || completedTurns.value.has(turnKey)) return
  completedTurns.value = new Set([...completedTurns.value, turnKey])
}

defineExpose({ entries, replace, append, prepend, update, remove, removeContaining, clear, completeTurn })
</script>
