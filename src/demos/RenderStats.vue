<script setup lang="ts">
import { inject } from 'vue'
import type { Ref } from 'vue'

const ticks = inject<Ref<number>>('render-ticks')
</script>

<template>
  <p v-if="ticks" class="muted">这个面板自己的更新次数：{{ ticks }}。次数增加来自父组件提交更新，不代表静态节点也做了 DOM 操作。</p>
</template>
