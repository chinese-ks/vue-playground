<script setup lang="ts">
import { useCounterStore } from '../stores/counter'

const store = useCounterStore()
</script>

<template>
  <p class="card">另一块组件读到的 count：{{ store.count }}，双倍：{{ store.doubled }}</p>
</template>
