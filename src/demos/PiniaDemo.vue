<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCounterStore } from '../stores/counter'
import StoreReader from './StoreReader.vue'

const store = useCounterStore()
const snapshot = store.count
const linked = storeToRefs(store)
</script>

<template>
  <div class="demo">
    <h3>同一个 store，两块界面</h3>
    <div class="stack">
      <div class="row">
        <button type="button" class="primary" @click="store.inc()">+1</button>
        <button type="button" @click="store.reset()">归零</button>
      </div>
      <p>当时解构拷走的数字：<strong>{{ snapshot }}</strong></p>
      <p>storeToRefs 的 count：<strong>{{ linked.count }}</strong>，doubled：<strong>{{ linked.doubled }}</strong></p>
      <p>直接读 store.count：<strong>{{ store.count }}</strong></p>
      <StoreReader />
    </div>
    <p class="note">actions 可以直接解构，store.inc 这种函数引用是稳定的。state 和 getter 要用 storeToRefs，否则拿到的是当时的值。</p>
  </div>
</template>
