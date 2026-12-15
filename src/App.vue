<script setup lang="ts">
import { useRoute } from 'vue-router'
import { groupOrder, groupedTopics } from './data/topics'
import { navLogs } from './composables/navLog'

const route = useRoute()
const grouped = groupedTopics()

function topicActive(id: string) {
  return route.name === 'topic' && route.params.id === id
}
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <h1><RouterLink to="/">Vue 面试题</RouterLink></h1>
      <p class="version">Vue 3 · 题库和可运行示例</p>

      <div class="nav-group">
        <RouterLink to="/" class="nav-link" :class="{ active: route.path === '/' }">总览</RouterLink>
        <RouterLink to="/notes" class="nav-link" :class="{ active: route.path === '/notes' }">全部解析</RouterLink>
        <RouterLink to="/quiz" class="nav-link" :class="{ active: route.path === '/quiz' }">自测</RouterLink>
      </div>

      <div v-for="group in groupOrder" :key="group" class="nav-group">
        <h2>{{ group }}</h2>
        <RouterLink
          v-for="topic in grouped[group]"
          :key="topic.id"
          class="nav-link"
          :class="{ active: topicActive(topic.id) }"
          :to="`/topics/${topic.id}`"
        >
          {{ topic.title }}
        </RouterLink>
      </div>

      <div class="nav-log">
        <h2>本次导航</h2>
        <p v-if="navLogs.length === 0" class="muted">切换页面后，这里会留下守卫日志。</p>
        <p v-for="(line, index) in navLogs.slice(0, 4)" :key="index">{{ line }}</p>
        <RouterLink to="/topics/router">看守卫顺序</RouterLink>
      </div>
    </aside>
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>
