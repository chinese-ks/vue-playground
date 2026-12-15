<script setup lang="ts">
import { onBeforeUpdate, onMounted, onUpdated, ref } from 'vue'
import LifeChild from './LifeChild.vue'
import LifeLogView from './LifeLogView.vue'
import { clearLife, pushLife } from './lifeLog'

clearLife()

const show = ref(true)
const n = ref(1)

onMounted(() => pushLife('父 mounted'))
onBeforeUpdate(() => pushLife('父 beforeUpdate'))
onUpdated(() => pushLife('父 updated'))
</script>

<template>
  <div class="demo">
    <h3>父子钩子顺序</h3>
    <div class="stack">
      <div class="row">
        <button type="button" class="primary" @click="show = !show">{{ show ? '卸载子组件' : '挂载子组件' }}</button>
        <button type="button" @click="n++">改子组件的 prop</button>
      </div>
      <LifeChild v-if="show" :n="n" />
      <LifeLogView />
    </div>
    <p class="note">
      改 prop 时，父组件先 beforeUpdate，渲染后才把新值传给子组件。子组件的 watch 默认排在它自己的 beforeUpdate 前面，最后才是父 updated。卸载时先父 beforeUpdate，再子 beforeUnmount，子 unmounted 在父 updated 之前。
    </p>
  </div>
</template>
