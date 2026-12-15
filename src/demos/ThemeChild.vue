<script setup lang="ts">
import { inject } from 'vue'
import type { Ref } from 'vue'

const theme = inject<Ref<'light' | 'dark'>>('theme')
</script>

<template>
  <p v-if="theme" class="card" :class="theme">子组件 inject 到的主题：{{ theme }}</p>
</template>
