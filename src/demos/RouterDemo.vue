<script setup lang="ts">
import { clearNavLog, navLogs } from '../composables/navLog'
</script>

<template>
  <div class="demo">
    <h3>下面几次跳转会写进左侧「本次导航」</h3>
    <div class="row">
      <RouterLink class="btn primary" to="/topics/pinia">去 Pinia（同一路由组件）</RouterLink>
      <RouterLink class="btn" to="/quiz">去自测（离开专题页）</RouterLink>
      <button type="button" @click="clearNavLog">清空</button>
    </div>
    <ol class="log-box">
      <li v-for="(line, index) in navLogs" :key="index">{{ line }}</li>
    </ol>
    <p class="note">
      去 Pinia：TopicPage 被复用，顺序是 beforeEach → beforeRouteUpdate → afterEach，没有 beforeRouteLeave，也没有 beforeEnter。
      去自测：先 beforeRouteLeave，再 beforeEach，再 afterEach。从别的页面再进任意专题，才会再出现 beforeEnter。
    </p>
  </div>
</template>
