<script setup lang="ts">
import { computed, ref } from 'vue'
import { hotQuestions, questionStats, topics } from '../data/topics'

const stats = questionStats()
const keyword = ref('')

const hits = computed(() => {
  const needle = keyword.value.trim().toLowerCase()
  if (!needle) return []
  return topics.flatMap((topic) =>
    topic.questions
      .filter((item) => {
        const text = [
          item.title,
          ...item.blocks.flatMap((block) => (block.kind === 'ul' ? block.items : [block.text])),
        ]
          .join('\n')
          .toLowerCase()
        return text.includes(needle)
      })
      .map((item) => ({ topic, item })),
  )
})
</script>

<template>
  <div class="home">
    <h2>Vue 3 面试题</h2>
    <p class="lead">
      按专题看解析。带示例的专题可以在页面上改状态，对照题目里的说法。题库覆盖响应式、组件、路由、Pinia，以及编译和更新过程。
    </p>
    <div class="home-stats">
      <span class="stat">{{ stats.topics }} 个专题</span>
      <span class="stat">{{ stats.total }} 道题</span>
      <span class="stat">{{ stats.hot }} 道高频</span>
    </div>
    <input v-model="keyword" class="search" type="search" placeholder="搜索题目或解析，例如 nextTick、key、Pinia" />

    <template v-if="keyword.trim()">
      <h2>搜索结果</h2>
      <p v-if="hits.length === 0" class="muted">没有匹配的题目。</p>
      <div v-else class="hot-list">
        <RouterLink v-for="hit in hits" :key="hit.item.id" class="hit" :to="`/topics/${hit.topic.id}#${hit.item.id}`">
          <span>{{ hit.item.title }}</span>
          <small>{{ hit.topic.title }} · {{ hit.item.level }}</small>
        </RouterLink>
      </div>
    </template>

    <template v-else>
      <h2>专题</h2>
      <div class="card-grid">
        <RouterLink v-for="topic in topics" :key="topic.id" class="topic-card" :to="`/topics/${topic.id}`">
          <small class="muted">{{ topic.group }}</small>
          <strong>{{ topic.title }}</strong>
          <span>{{ topic.questions.length }} 题<span v-if="topic.demo"> · 可运行示例</span></span>
        </RouterLink>
      </div>

      <h2>高频题</h2>
      <ul class="hot-list">
        <li v-for="hit in hotQuestions" :key="hit.item.id">
          <RouterLink :to="`/topics/${hit.topic.id}#${hit.item.id}`">
            <span>{{ hit.item.title }}</span>
            <small>{{ hit.topic.title }}</small>
          </RouterLink>
        </li>
      </ul>
    </template>
  </div>
</template>
