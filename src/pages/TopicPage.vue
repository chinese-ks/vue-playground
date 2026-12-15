<script setup lang="ts">
import { computed, nextTick, watch } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute } from 'vue-router'
import QuestionList from '../components/QuestionList.vue'
import { pushNavLog } from '../composables/navLog'
import { topics } from '../data/topics'

const route = useRoute()

const topic = computed(() => topics.find((item) => item.id === route.params.id))
const index = computed(() => topics.findIndex((item) => item.id === route.params.id))
const prev = computed(() => (index.value > 0 ? topics[index.value - 1] : undefined))
const next = computed(() => topics[index.value + 1])
const openId = computed(() => route.hash.replace('#', ''))

onBeforeRouteUpdate((to, from) => {
  pushNavLog(`beforeRouteUpdate: ${from.fullPath} → ${to.fullPath}`)
})

onBeforeRouteLeave((to, from) => {
  pushNavLog(`beforeRouteLeave: ${from.fullPath} → ${to.fullPath}`)
})

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    const id = route.hash.replace('#', '')
    if (id) {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
      return
    }
    document.querySelector('.main')?.scrollTo({ top: 0 })
  },
  { immediate: true },
)
</script>

<template>
  <article v-if="topic" class="panel">
    <p class="kicker">{{ topic.group }}</p>
    <h2>{{ topic.title }}</h2>
    <p class="lead">{{ topic.summary }}</p>
    <component :is="topic.demo" v-if="topic.demo" />
    <QuestionList :questions="topic.questions" :open-id="openId" />
    <div class="pager">
      <RouterLink v-if="prev" :to="`/topics/${prev.id}`">上一专题 · {{ prev.title }}</RouterLink>
      <span v-else />
      <RouterLink v-if="next" :to="`/topics/${next.id}`">下一专题 · {{ next.title }}</RouterLink>
    </div>
  </article>
</template>
