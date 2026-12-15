<script setup lang="ts">
import { computed, ref } from 'vue'
import { quiz } from '../data/quiz'

const picked = ref<Record<string, number>>({})

const answered = computed(() => Object.keys(picked.value).length)
const score = computed(() => quiz.filter((item) => picked.value[item.id] === item.answer).length)
const finished = computed(() => answered.value === quiz.length)

function choose(id: string, index: number) {
  if (picked.value[id] != null) return
  picked.value = { ...picked.value, [id]: index }
}

function choiceClass(id: string, index: number, answer: number) {
  const selected = picked.value[id]
  if (selected == null) return 'choice'
  if (index === answer) return 'choice right'
  if (index === selected) return 'choice wrong'
  return 'choice'
}

function reset() {
  picked.value = {}
}
</script>

<template>
  <article class="panel">
    <p class="kicker">自测</p>
    <h2>12 道选择</h2>
    <p class="lead">选完才能看到解析。答错的选项会留下，正确项会标出来。</p>
    <p class="muted">已答 {{ answered }} / {{ quiz.length }}<span v-if="finished"> · 得分 {{ score }}</span></p>

    <section v-for="(item, index) in quiz" :key="item.id" class="demo">
      <h3>{{ index + 1 }}. {{ item.prompt }}</h3>
      <button
        v-for="(choice, choiceIndex) in item.choices"
        :key="choice"
        type="button"
        :class="choiceClass(item.id, choiceIndex, item.answer)"
        @click="choose(item.id, choiceIndex)"
      >
        {{ choice }}
      </button>
      <p v-if="picked[item.id] != null" class="note">{{ item.explain }}</p>
    </section>

    <div class="row">
      <button type="button" @click="reset">重新作答</button>
      <RouterLink class="btn" to="/notes">去看全部解析</RouterLink>
    </div>
  </article>
</template>
