# Vue 3 面试笔记

配合本目录旁的页面：`npm run dev` 后从左侧进专题。能点的差异放在示例里，这份笔记用来串起来讲。

版本锚点：Vue 3.5（`script setup`、`defineModel`、响应式 props 解构、`onWatcherCleanup`）、Vue Router 4、Pinia。

---

## 1. 先把定位说清

Vue 用组件描述「当前状态下界面长什么样」，再把 DOM 更新过去。数据父到子单向流动。

MVVM 是早期类比，不是实现。现在更准确的说法是：带编译器的组件框架，响应式系统驱动渲染。

| | Vue 2 | Vue 3 |
| --- | --- | --- |
| 响应式 | `defineProperty`，后加属性要 `Vue.set` | `Proxy`，新增、删除、Map/Set 都能覆盖 |
| 入口 | `new Vue` | `createApp`，应用之间隔离 |
| 组织代码 | Options、mixin | `script setup`、composable |
| `v-if` / `v-for` | 同一元素上 `v-for` 优先 | `v-if` 优先，不要写在一起 |
| 组件 v-model | `value` + `input`，`.sync` | `modelValue`，`v-model:arg` |
| 已删除 | — | filters、`$on/$off`、`$listeners` |

mixin 的问题是来源不明显、同名互相覆盖。composable 是普通函数，每次调用默认各有一份状态。

`defineProps`、`defineEmits`、`defineModel`、`defineExpose` 是编译宏。Vue 3.5 里对 props 解构仍保持响应式，是编译器改写的结果。

---

## 2. 响应式

读的时候 `track`，写的时候 `trigger`。组件渲染、`computed`、`watch` 都是 effect。

- 原始值用 `ref`，因为 Proxy 包不住数字和字符串。脚本里 `.value`，模板里自动拆开。
- `reactive` 只能装对象。整体替换时模板如果还握着旧代理，就不会更新。
- 解构 `reactive` 会断开。用 `toRefs`。
- `reactive({ count: ref(0) }).count` 会拆成数字。数组元素和 `Map` 的值不会拆。
- `shallowRef` 只追踪引用。`markRaw` 放过第三方实例。`readonly` 挡写入。

口诀：拿不准就用 `ref`；要从 `reactive` 里抽出字段用 `toRefs`；要整份换掉，换的是 `ref.value`。

---

## 3. computed 和 watch

`computed` 懒计算、依赖不变就用缓存。模板里的方法每次渲染都跑。不要在 `computed` 里请求或改别的状态。

| | watch | watchEffect |
| --- | --- | --- |
| 依赖 | 自己写明 | 执行时读到什么算什么 |
| 默认 | 不立刻跑 | 立刻跑 |
| 旧值 | 有 | 没有 |

`flush: 'pre'` 是默认，渲染前跑。`'post'` 在 DOM 更新后，和 `nextTick` 量布局的时机接近。`'sync'` 少用。

写在 `setup` 里的侦听器随组件卸载停止。异步回调里创建的要自己 `stop`，或放进 `effectScope`。Vue 3.5 用 `onWatcherCleanup` 清定时器和订阅，必须在回调里同步登记。

---

## 4. 生命周期

`setup` 在 `beforeCreate` 之前。没有单独的 created 钩子，初始化就写在 `setup` 里。

| Options | Composition |
| --- | --- |
| beforeMount / mounted | onBeforeMount / onMounted |
| beforeUpdate / updated | onBeforeUpdate / onUpdated |
| beforeDestroy / destroyed | onBeforeUnmount / onUnmounted |
| activated / deactivated | onActivated / onDeactivated |

挂载：父 setup → 父 beforeMount → 子 setup → 子 beforeMount → 子 mounted → 父 mounted。

更新：父 beforeUpdate → 子 beforeUpdate → 子 updated → 父 updated。

卸载：父 beforeUnmount → 子 beforeUnmount → 子 unmounted → 父 unmounted。

KeepAlive 第一次会 `mounted`，并且紧接着 `activated`。之后切走只有 `deactivated`，回来只有 `activated`。只在 `mounted` / `unmounted` 里开关的定时器，缓存之后仍会跑。

---

## 5. 模板

- `v-if` 真的不创建，切换会丢掉内部状态。很少出现的内容用它。
- `v-show` 只改 `display`。频繁开关用它。
- 过滤做成 `computed`，或外层 `template v-for`、内层 `v-if`。
- `key` 用业务 id。`index` 在插入和排序时会复用错组件，输入内容串行。换 `key` 可以故意让组件重建。
- 原生 `v-model` 是 `:value` + `@input`。`.lazy` 改听 `change`，`.number` 和 `.trim` 是修饰符。
- `v-html` 不编译模板。用户内容有 XSS，能用插值就别用。

自定义指令适合碰 DOM：聚焦、点击外部、挂第三方库。有界面、有状态就用组件。钩子是 `created`、`beforeMount`、`mounted`、`beforeUpdate`、`updated`、`beforeUnmount`、`unmounted`。

---

## 6. 组件通信

父到子用 props，子到父用 emit，双向约定用 `v-model`，子树共享用 `provide`，和树无关的全局状态用 Pinia。Vue 3 没有事件总线。

不要改 props。对象 props 改字段会直接改到父组件的数据。

```vue
<!-- 父 -->
<NameField v-model="name" />
<NameField v-model:title="title" />

<!-- 子 -->
const name = defineModel<string>()
const title = defineModel<string>('title')
```

没声明的属性和监听会落到单个根节点。`class` / `style` 会合并。多根节点无法自动落，要 `inheritAttrs: false` 再用 `useAttrs()` 手动绑。声明过的 emits 不会变成根上的原生监听。

`script setup` 默认不向父组件暴露绑定。父组件要调用方法时，子组件 `defineExpose`。

---

## 7. 插槽和 provide

默认插槽、具名插槽、作用域插槽。作用域插槽的数据在子组件，样子由父组件决定。

运行时插槽是函数。它在父组件渲染时执行，不稳定的插槽会让子组件跟着更新。

`provide` 沿组件父链查找，不看 DOM 被 Teleport 到哪里。要响应式就提供 `ref` 或 `reactive`，不要提供 `.value` 当时的那个值。

只活在一棵子树里的用 `provide`。多个页面都要、离开当前树还要在的，用 Pinia。

---

## 8. 内置组件

Teleport 只改 DOM 挂载点。provide、emit 仍走组件树。原生事件沿真实 DOM 冒泡，挂到 `body` 之后父元素上的 click 收不到。

KeepAlive 按组件 `name` 匹配 `include` / `exclude`。`script setup` 要 `defineOptions({ name })`。`max` 限制缓存个数。

`<component :is>` 切换的是组件。同一组件要清空内部状态时另加 `key`。

`defineAsyncComponent(() => import('./Panel.vue'))` 用来拆包。Suspense 等的是异步 setup 或异步组件，不是所有接口请求的标准写法。

---

## 9. Vue Router 4

- `createWebHashHistory` 不要求服务器配合。
- `createWebHistory` 要让未知路径回落到 `index.html`。
- `createMemoryHistory` 没有地址栏。

一次导航：

1. `beforeRouteLeave`
2. 全局 `beforeEach`
3. 复用组件的 `beforeRouteUpdate`
4. 路由配置上的 `beforeEnter`
5. 解析异步组件
6. `beforeRouteEnter`（还没有实例）
7. 全局 `beforeResolve`
8. 确认后 `afterEach`
9. 更新 DOM

守卫用返回值：`false` 取消，`{ name: 'login' }` 重定向。`router.push` 失败不一定抛错，用 `isNavigationFailure` 判断。

`/topics/router` → `/topics/pinia` 复用同一个页面组件，`mounted` 不会重来。在 `onBeforeRouteUpdate` 或 `watch(route.params)` 里接新参数。

---

## 10. Pinia

没有 mutations，没有 namespaced modules。`ref` 是 state，`computed` 是 getter，函数是 action。

解构 state / getter 会断开，用 `storeToRefs`。action 可以直接解构。模板里写 `store.count` 是属性访问，不会断。

---

## 11. 编译和更新

虚拟 DOM 是一次界面的普通对象描述，对比本身有成本。Vue 3 快在编译结果：

- 静态节点提升到渲染函数外，标记 `HOISTED`（-1），更新时跳过。
- 动态节点带补丁标记：文本 1、class 2、style 4、其他动态绑定 8。
- Block 记下动态子节点，更新时走这张短名单。
- 同一层列表按 key 对齐后，用最长递增子序列找出不用移动的那段，减少 DOM 搬移。

从赋值到画面变化：`trigger` → 组件 effect 进队列 → 微任务里重新渲染 → `patch`。同一轮的多次修改会合并。子组件 props 没变、插槽也稳定时，可以不跟着重渲染。这点和 React「父函数重跑，子函数默认也跑」不同。

---

## 12. nextTick 和性能

改完状态立刻读布局，读到的是旧 DOM。`await nextTick()` 排在这次提交之后，内部是 `Promise.then`。

性能题先分清是次数多还是单次太重。

- 超长列表分页或虚拟滚动。
- 只整份替换的数据用 `shallowRef`，第三方实例用 `markRaw`。
- 稳定 `key`，筛选放 `computed`。
- 路由和重组件异步加载。
- KeepAlive 配 `max`。
- `v-once`、`v-memo` 在测量之后再用。
- 模板里不要每次新建对象当 props。
