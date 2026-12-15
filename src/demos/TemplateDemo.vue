<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Directive } from 'vue'
import KeyedRow from './KeyedRow.vue'

const showIf = ref(true)
const showShow = ref(true)
const ifHost = ref<HTMLElement | null>(null)
const showHost = ref<HTMLElement | null>(null)
const report = ref('点「检查 DOM」对比两种写法')

const people = [
  { id: 'a', name: 'Ada', active: true },
  { id: 'b', name: 'Grace', active: false },
  { id: 'c', name: 'Lin', active: true },
]
const activePeople = computed(() => people.filter((item) => item.active))

type Row = { id: string; label: string }
const items = ref<Row[]>([
  { id: 'apple', label: '苹果' },
  { id: 'banana', label: '香蕉' },
  { id: 'cherry', label: '樱桃' },
])
const useIndex = ref(true)

function prepend() {
  items.value = [{ id: crypto.randomUUID(), label: `新品 ${items.value.length + 1}` }, ...items.value]
}

function inspect() {
  const ifNode = ifHost.value?.querySelector('[data-probe]')
  const showNode = showHost.value?.querySelector('[data-probe]')
  const display = showNode ? getComputedStyle(showNode).display : '节点不在'
  report.value = `v-if：${ifNode ? '节点在 DOM 里' : '节点不在 DOM 里'}。v-show：display = ${display}`
}

const inputKey = ref(0)
const vFocus: Directive<HTMLElement> = {
  mounted(el) {
    el.focus()
  },
}
</script>

<template>
  <div class="demo">
    <h3>v-if 拆掉节点，v-show 只改 display</h3>
    <div class="row">
      <button type="button" class="primary" @click="showIf = !showIf">切换 v-if</button>
      <button type="button" @click="showShow = !showShow">切换 v-show</button>
      <button type="button" @click="inspect">检查 DOM</button>
    </div>
    <div class="row" style="margin-top: 10px">
      <div ref="ifHost">
        <span v-if="showIf" class="probe" data-probe>v-if 内容</span>
        <span v-else class="muted">v-if 已移除</span>
      </div>
      <div ref="showHost">
        <span v-show="showShow" class="probe" data-probe>v-show 内容</span>
      </div>
    </div>
    <p class="note">{{ report }}</p>
  </div>

  <div class="demo">
    <h3>要过滤就先算好，别在同一个标签上写 v-if 和 v-for</h3>
    <ul class="clean">
      <li v-for="person in activePeople" :key="person.id">{{ person.name }}</li>
    </ul>
  </div>

  <div class="demo">
    <h3>先打字，再往头部插一项</h3>
    <div class="row">
      <button type="button" :class="{ primary: useIndex }" @click="useIndex = true">key = index</button>
      <button type="button" :class="{ primary: !useIndex }" @click="useIndex = false">key = id</button>
      <button type="button" @click="prepend">头部插入</button>
    </div>
    <ul class="clean">
      <KeyedRow
        v-for="(item, index) in items"
        :key="useIndex ? index : item.id"
        :label="item.label"
      />
    </ul>
    <p class="note warn">index 让 Vue 以为「第 0 行还是原来那一行」，输入框里的字会留在旧位置上。</p>
  </div>

  <div class="demo">
    <h3>自定义指令：挂载时聚焦</h3>
    <div class="row">
      <input :key="inputKey" v-focus placeholder="挂载时会聚焦到这里" />
      <button type="button" class="primary" @click="inputKey++">换 key，重新挂载</button>
    </div>
  </div>
</template>
