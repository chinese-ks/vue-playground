<script setup lang="ts">
import { onBeforeMount, onBeforeUnmount, onBeforeUpdate, onMounted, onUnmounted, onUpdated, watch } from 'vue'
import { pushLife } from './lifeLog'

const props = defineProps<{ n: number }>()

onBeforeMount(() => pushLife('子 beforeMount'))
onMounted(() => pushLife('子 mounted'))
onBeforeUpdate(() => pushLife('子 beforeUpdate'))
onUpdated(() => pushLife('子 updated'))
onBeforeUnmount(() => pushLife('子 beforeUnmount'))
onUnmounted(() => pushLife('子 unmounted'))

watch(
  () => props.n,
  (value) => pushLife(`子 watch：n = ${value}`),
)
</script>

<template>
  <p class="card">子组件 n = {{ n }}</p>
</template>
