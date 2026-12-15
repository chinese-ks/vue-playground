<script setup lang="ts">
import { computed, nextTick, onWatcherCleanup, ref, watch, watchEffect } from 'vue'

const qty = ref(1)
const tick = ref(0)
let computedHits = 0
let methodHits = 0
const gap = ref('先点「无关渲染」，看 computed 会不会重算')

const total = computed(() => {
  computedHits += 1
  return qty.value * 8
})

function methodTotal() {
  methodHits += 1
  return qty.value * 8
}

async function rerender() {
  const beforeComputed = computedHits
  const beforeMethod = methodHits
  tick.value += 1
  await nextTick()
  gap.value = `这一轮 computed +${computedHits - beforeComputed}，method +${methodHits - beforeMethod}。tick=${tick.value}`
}

const keyword = ref('')
const logs = ref<string[]>([])
const lines: string[] = []

function pushLog(message: string) {
  lines.unshift(message)
  logs.value = lines.slice(0, 8)
}

watch(keyword, (value, oldValue) => {
  pushLog(`watch：${oldValue || '空'} → ${value || '空'}`)
})

watchEffect(() => {
  const text = keyword.value
  pushLog(`watchEffect：读到「${text || '空'}」`)
})

const trackTime = ref(false)
const clock = ref('计时未开始')

watchEffect(() => {
  if (!trackTime.value) {
    clock.value = '计时未开始'
    return
  }
  const label = keyword.value || '默认'
  const id = window.setInterval(() => {
    clock.value = `${label} @ ${new Date().toLocaleTimeString()}`
  }, 1000)
  onWatcherCleanup(() => window.clearInterval(id))
})

function clearLogs() {
  lines.length = 0
  logs.value = []
}
</script>

<template>
  <div class="demo">
    <h3>computed 有缓存，模板里的方法没有</h3>
    <p :data-tick="tick">单价 8，数量 {{ qty }}。computed = {{ total }}，method = {{ methodTotal() }}</p>
    <div class="row">
      <button type="button" class="primary" @click="qty++">数量 +1</button>
      <button type="button" @click="rerender">无关渲染</button>
    </div>
    <p class="note">{{ gap }}</p>
  </div>

  <div class="demo">
    <h3>watch 等变化，watchEffect 进来就跑</h3>
    <div class="stack">
      <input v-model="keyword" placeholder="输入关键字" />
      <div class="row">
        <button type="button" @click="clearLogs">清空日志</button>
        <button type="button" class="primary" @click="trackTime = !trackTime">
          {{ trackTime ? '停止计时' : '开始计时' }}
        </button>
        <span>{{ clock }}</span>
      </div>
      <ol class="log-box">
        <li v-for="(line, index) in logs" :key="index">{{ line }}</li>
      </ol>
    </div>
    <p class="note">
      清空后再打字：watchEffect 和 watch 都会出现，但 watch 能拿到旧值。打开计时后改关键字，旧的 setInterval 会被 onWatcherCleanup 清掉，时钟前缀跟着变。
    </p>
  </div>
</template>
