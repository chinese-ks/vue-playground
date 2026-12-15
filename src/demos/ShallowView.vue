<script setup lang="ts">
import { inject } from 'vue'
import type { Ref } from 'vue'

const list = inject<Ref<Array<{ id: number; text: string }>>>('shallow-list')
</script>

<template>
  <p v-if="list" class="card">渲染结果：{{ list[0]?.text }}</p>
</template>
