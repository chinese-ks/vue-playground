<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ label: string }>()

const text = ref('')
</script>

<template>
  <li class="row">
    <span class="grow">{{ label }}</span>
    <input v-model="text" placeholder="在这里打字" />
  </li>
</template>
