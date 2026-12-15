<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Question } from '../data/types'

const props = defineProps<{
  questions: Question[]
  openId?: string
  expandAll?: boolean
}>()

const opened = ref<string[]>(
  props.expandAll ? props.questions.map((item) => item.id) : props.openId ? [props.openId] : [],
)

watch(
  () => props.openId,
  (id) => {
    if (id && !opened.value.includes(id)) opened.value = [...opened.value, id]
  },
)

function toggle(id: string) {
  opened.value = opened.value.includes(id)
    ? opened.value.filter((item) => item !== id)
    : [...opened.value, id]
}

function isOpen(id: string) {
  return opened.value.includes(id)
}
</script>

<template>
  <div class="q-list">
    <article v-for="question in questions" :id="question.id" :key="question.id" class="q-item">
      <button type="button" class="q-head" @click="toggle(question.id)">
        <span class="badge" :data-level="question.level">{{ question.level }}</span>
        <span class="q-title">{{ question.title }}</span>
        <span class="chev">{{ isOpen(question.id) ? '收起' : '看解析' }}</span>
      </button>
      <div v-if="isOpen(question.id)" class="q-body">
        <template v-for="(block, index) in question.blocks" :key="index">
          <p v-if="block.kind === 'p'">{{ block.text }}</p>
          <ul v-else-if="block.kind === 'ul'">
            <li v-for="(item, itemIndex) in block.items" :key="itemIndex">{{ item }}</li>
          </ul>
          <pre v-else><code>{{ block.text }}</code></pre>
        </template>
      </div>
    </article>
  </div>
</template>
