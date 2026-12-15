<script setup lang="ts">
import { clearLife, lifeLines } from './lifeLog'
</script>

<template>
  <div class="stack">
    <div class="row">
      <button type="button" @click="clearLife">清空日志</button>
    </div>
    <ol class="log-box">
      <li v-for="(line, index) in lifeLines" :key="index">{{ line }}</li>
    </ol>
  </div>
</template>
