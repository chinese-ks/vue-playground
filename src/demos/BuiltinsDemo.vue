<script setup lang="ts">
import { computed, ref } from 'vue'
import DraftForm from './DraftForm.vue'
import LifeLogView from './LifeLogView.vue'
import StatPane from './StatPane.vue'
import { clearLife } from './lifeLog'

clearLife()

const cache = ref(true)
const tab = ref<'draft' | 'stat'>('draft')
const current = computed(() => (tab.value === 'draft' ? DraftForm : StatPane))

const showChip = ref(false)
const toBody = ref(true)
</script>

<template>
  <div class="demo">
    <h3>KeepAlive：切走不卸载</h3>
    <div class="stack">
      <div class="row">
        <button type="button" :class="{ primary: tab === 'draft' }" @click="tab = 'draft'">草稿</button>
        <button type="button" :class="{ primary: tab === 'stat' }" @click="tab = 'stat'">统计</button>
        <button type="button" @click="cache = !cache">{{ cache ? '关闭缓存' : '打开缓存' }}</button>
      </div>
      <KeepAlive v-if="cache">
        <component :is="current" />
      </KeepAlive>
      <component :is="current" v-else />
      <LifeLogView />
    </div>
    <p class="note">第一次挂上时会同时看到 mounted 和 activated。之后开着缓存切换，只走 deactivated / activated，输入还在。关掉缓存再切换，会看到 unmounted，回来是新的 mounted，输入被清掉。</p>
  </div>

  <div class="demo">
    <h3>Teleport：逻辑父组件不变，DOM 可以挂走</h3>
    <div class="row">
      <button type="button" class="primary" @click="showChip = !showChip">{{ showChip ? '收起' : '显示一块内容' }}</button>
      <button type="button" @click="toBody = !toBody">{{ toBody ? '改挂到下面的盒子' : '改挂到 body' }}</button>
    </div>
    <div id="teleport-target" class="card" style="margin-top: 10px">
      <span class="muted">本地挂载点 #teleport-target</span>
    </div>
    <Teleport :to="toBody ? 'body' : '#teleport-target'">
      <p v-if="showChip" class="card" :class="{ 'teleport-chip': toBody }">
        这段话的父组件仍是本页。DOM {{ toBody ? '挂在 body 右下角' : '挂在上面的盒子里' }}。
        <button type="button" @click="showChip = false">关闭</button>
      </p>
    </Teleport>
  </div>
</template>
