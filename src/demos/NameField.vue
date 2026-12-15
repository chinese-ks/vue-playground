<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
  <label class="stack">
    <span>子组件 defineModel</span>
    <input v-model="model" placeholder="输入姓名" />
  </label>
</template>
