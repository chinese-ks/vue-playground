<script setup lang="ts">
import { onMounted, onUpdated, provide, ref } from 'vue'
import RenderStats from './RenderStats.vue'

const count = ref(0)
const ticks = ref(0)
provide('render-ticks', ticks)

onMounted(() => {
  ticks.value = 1
})

onUpdated(() => {
  ticks.value += 1
})
</script>

<template>
  <div class="demo">
    <h3>静态标题提升出去，数字才是动态节点</h3>
    <p class="muted">点按钮只会改 count。标题这段文字在真实编译结果里会被提到渲染函数外面。</p>
    <div class="row">
      <button type="button" class="primary" @click="count++">count = {{ count }}</button>
    </div>
    <RenderStats />
    <pre class="snippet">const _hoisted = createElementVNode('h3', null, '静态标题')

function render() {
  return (openBlock(), createElementBlock('div', null, [
    _hoisted,
    createElementVNode('button', { onClick: inc }, toDisplayString(count), 9 /* TEXT + PROPS */),
  ]))
}</pre>
    <table class="flag-table">
      <thead>
        <tr>
          <th>标记</th>
          <th>值</th>
          <th>更新时做什么</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>TEXT</td>
          <td>1</td>
          <td>只改文本</td>
        </tr>
        <tr>
          <td>CLASS</td>
          <td>2</td>
          <td>只改 class</td>
        </tr>
        <tr>
          <td>STYLE</td>
          <td>4</td>
          <td>只改 style</td>
        </tr>
        <tr>
          <td>PROPS</td>
          <td>8</td>
          <td>只对照动态绑定</td>
        </tr>
        <tr>
          <td>HOISTED</td>
          <td>-1</td>
          <td>静态节点，跳过</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
