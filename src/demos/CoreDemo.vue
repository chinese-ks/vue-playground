<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div class="demo">
    <h3>跑一下：界面是状态的函数</h3>
    <p class="muted">数字只放在 count 里。点击改的是状态，按钮上的字是渲染结果，没有人去手动改 DOM。</p>
    <div class="row">
      <button type="button" class="primary" @click="count++">点击 {{ count }}</button>
      <span>当前状态 count = {{ count }}</span>
    </div>
  </div>
</template>
