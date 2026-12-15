<script setup lang="ts">
import { provide, ref } from 'vue'
import SlotList from './SlotList.vue'
import ThemeChild from './ThemeChild.vue'

const items = [
  { id: '1', label: '写解析', done: true },
  { id: '2', label: '跑示例', done: false },
]
const theme = ref<'light' | 'dark'>('light')
provide('theme', theme)
</script>

<template>
  <div class="demo">
    <h3>作用域插槽：数据在子组件，样子由父组件定</h3>
    <p class="muted">左边用了插槽，右边用子组件自己的默认内容。</p>
    <div class="row" style="align-items: flex-start">
      <div class="grow">
        <SlotList :items="items">
          <template #row="{ item }">
            <strong>{{ item.done ? '完成' : '待办' }}</strong>
            · {{ item.label }}
          </template>
        </SlotList>
      </div>
      <div class="grow">
        <SlotList :items="items" />
      </div>
    </div>
  </div>

  <div class="demo">
    <h3>provide 下去的是同一个 ref</h3>
    <div class="row">
      <button type="button" class="primary" @click="theme = theme === 'light' ? 'dark' : 'light'">
        切换主题
      </button>
    </div>
    <ThemeChild />
  </div>
</template>
