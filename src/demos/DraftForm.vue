<script setup lang="ts">
import { onActivated, onDeactivated, onMounted, onUnmounted, ref } from 'vue'
import { pushLife } from './lifeLog'

defineOptions({ name: 'DraftForm' })

const text = ref('')

onMounted(() => pushLife('草稿 mounted'))
onUnmounted(() => pushLife('草稿 unmounted'))
onActivated(() => pushLife('草稿 activated'))
onDeactivated(() => pushLife('草稿 deactivated'))
</script>

<template>
  <label class="stack">
    <span>草稿（切走再回来，看文字还在不在）</span>
    <input v-model="text" placeholder="写点字再切换" />
  </label>
</template>
