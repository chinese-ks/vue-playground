<script setup lang="ts">
defineProps<{
  items: { id: string; label: string; done: boolean }[]
}>()
</script>

<template>
  <ul class="clean">
    <li v-for="item in items" :key="item.id">
      <slot name="row" :item="item">{{ item.label }}</slot>
    </li>
  </ul>
</template>
