<script setup lang="ts">
import { nextTick, provide, ref, shallowRef, triggerRef } from 'vue'
import ShallowView from './ShallowView.vue'

const label = ref('短')
const box = ref<HTMLElement | null>(null)
const syncWidth = ref(0)
const afterWidth = ref(0)

async function expand() {
  label.value = '这段文字变长之后，同步去量还是旧宽度'
  syncWidth.value = box.value?.offsetWidth ?? 0
  await nextTick()
  afterWidth.value = box.value?.offsetWidth ?? 0
}

function resetLabel() {
  label.value = '短'
  syncWidth.value = 0
  afterWidth.value = 0
}

const list = shallowRef([{ id: 1, text: '原始' }])
provide('shallow-list', list)
const peeked = ref('还没读取')

function peek() {
  peeked.value = list.value[0]?.text ?? ''
}

function mutateDeep() {
  const row = list.value[0]
  if (row) row.text = '只改了内部字段'
}

function replaceList() {
  list.value = [{ id: 1, text: '换成了新数组' }]
}

function poke() {
  triggerRef(list)
}
</script>

<template>
  <div class="demo">
    <h3>同步去量 DOM，量到的是旧的</h3>
    <div class="stack">
      <div>
        <p ref="box" class="card measure">{{ label }}</p>
      </div>
      <div class="row">
        <button type="button" class="primary" @click="expand">变长并测量</button>
        <button type="button" @click="resetLabel">复位</button>
      </div>
      <p>赋值后立刻量到的宽度：{{ syncWidth }} px</p>
      <p>nextTick 之后的宽度：{{ afterWidth }} px</p>
    </div>
  </div>

  <div class="demo">
    <h3>shallowRef 不追踪内部字段</h3>
    <div class="stack">
      <ShallowView />
      <p class="muted">手动读到的内部值：{{ peeked }}</p>
      <div class="row">
        <button type="button" @click="mutateDeep">改内部字段</button>
        <button type="button" @click="peek">读取内部值</button>
        <button type="button" @click="poke">triggerRef</button>
        <button type="button" class="primary" @click="replaceList">替换整个数组</button>
      </div>
    </div>
    <p class="note warn">
      先改内部字段，渲染结果仍是「原始」。再点「读取内部值」，能看到数据其实已经变了。triggerRef 或替换整个数组之后，渲染结果才会跟上。
    </p>
  </div>
</template>
