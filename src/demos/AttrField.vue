<script setup lang="ts">
import { computed, useAttrs } from 'vue'

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const attrText = computed(() => Object.keys(attrs).join('、') || '无')
</script>

<template>
  <label class="stack">
    <span>inheritAttrs: false，再手动绑到 input</span>
    <input v-bind="attrs" />
    <span class="muted">落到这个组件上的属性：{{ attrText }}</span>
  </label>
</template>
