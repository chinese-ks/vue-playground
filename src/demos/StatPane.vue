<script setup lang="ts">
import { onActivated, onDeactivated, onMounted, onUnmounted, ref } from 'vue'
import { pushLife } from './lifeLog'

defineOptions({ name: 'StatPane' })

const note = ref('')

onMounted(() => pushLife('统计 mounted'))
onUnmounted(() => pushLife('统计 unmounted'))
onActivated(() => pushLife('统计 activated'))
onDeactivated(() => pushLife('统计 deactivated'))
</script>

<template>
  <label class="stack">
    <span>统计</span>
    <input v-model="note" placeholder="另一份输入" />
  </label>
</template>
