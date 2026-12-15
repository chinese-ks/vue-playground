<script setup lang="ts">
import { ref } from 'vue'
import AttrField from './AttrField.vue'
import ExposeField from './ExposeField.vue'
import NameField from './NameField.vue'

const name = ref('Ada')
const exposed = ref<{ focus: () => void } | null>(null)

function focusChild() {
  exposed.value?.focus()
}
</script>

<template>
  <div class="demo">
    <h3>v-model 就是 modelValue</h3>
    <div class="stack">
      <NameField v-model="name" />
      <p>父组件里的 name：<strong>{{ name }}</strong></p>
    </div>
  </div>

  <div class="demo">
    <h3>属性不自动落到根节点</h3>
    <AttrField placeholder="这个 placeholder 是父组件传的" title="title 也在 attrs 里" />
  </div>

  <div class="demo">
    <h3>defineExpose 之后父组件才能调用</h3>
    <div class="row">
      <ExposeField ref="exposed" />
      <button type="button" class="primary" @click="focusChild">聚焦子输入框</button>
    </div>
  </div>
</template>
