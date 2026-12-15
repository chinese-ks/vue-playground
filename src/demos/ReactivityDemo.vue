<script setup lang="ts">
import { reactive, ref, toRefs } from 'vue'

const user = reactive({ name: 'Ada' })
const copied = ref(user.name)
const linked = toRefs(user)

const bag = ref({ n: 1 })
let loose = reactive({ n: 1 })
const looseView = ref(loose)

function rename() {
  user.name = user.name === 'Ada' ? 'Grace' : 'Ada'
}

function recopy() {
  copied.value = user.name
}

function bumpRef() {
  bag.value = { n: bag.value.n + 1 }
}

function wrongReplace() {
  loose = reactive({ n: loose.n + 1 })
}

function syncLoose() {
  looseView.value = loose
}
</script>

<template>
  <div class="demo">
    <h3>解构会断开，toRefs 不会</h3>
    <div class="stack">
      <div class="row">
        <button type="button" class="primary" @click="rename">改名</button>
        <button type="button" @click="recopy">把当前名字再拷一次</button>
      </div>
      <p>响应式对象 user.name：<strong>{{ user.name }}</strong></p>
      <p>解构时拷走的字符串：<strong>{{ copied }}</strong>（改名后不变）</p>
      <p>toRefs 链回去的名字：<strong>{{ linked.name }}</strong></p>
    </div>
  </div>

  <div class="demo">
    <h3>整体替换：ref 可以，reactive 的旧代理不行</h3>
    <div class="stack">
      <div class="row">
        <button type="button" class="primary" @click="bumpRef">替换 ref 里的对象 {{ bag.n }}</button>
        <button type="button" @click="wrongReplace">换一个新的 reactive</button>
        <button type="button" @click="syncLoose">把模板指到新对象</button>
      </div>
      <p>模板一直拿着的旧代理：<strong>{{ looseView.n }}</strong></p>
      <p class="muted">第二颗按钮已经把变量 loose 指到新对象了，但模板里的 looseView 还是旧代理，所以数字不动。第三颗按钮才把视图换过去。</p>
    </div>
  </div>
</template>
