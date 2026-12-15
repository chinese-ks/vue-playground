<script setup lang="ts">
import QuestionList from '../components/QuestionList.vue'
import { topics } from '../data/topics'
</script>

<template>
  <div class="home">
    <h2>全部解析</h2>
    <p class="lead">按专题展开。想对照可运行示例时，点进对应专题。</p>
    <article v-for="topic in topics" :key="topic.id" class="panel">
      <p class="kicker">{{ topic.group }}</p>
      <h2>{{ topic.title }}</h2>
      <p class="lead">{{ topic.summary }}</p>
      <QuestionList :questions="topic.questions" expand-all />
      <p v-if="topic.demo">
        <RouterLink :to="`/topics/${topic.id}`">打开这个专题的示例</RouterLink>
      </p>
    </article>
  </div>
</template>
