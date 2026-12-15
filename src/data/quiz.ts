export type QuizItem = {
  id: string
  prompt: string
  choices: string[]
  answer: number
  explain: string
}

export const quiz: QuizItem[] = [
  {
    id: 'q-proxy',
    prompt: 'Vue 3 的响应式核心是什么？',
    choices: ['Object.defineProperty', 'Proxy', '脏检查', '发布订阅一定要靠 Vue.set'],
    answer: 1,
    explain: '对象用 Proxy 收集依赖和触发更新。原始值包在 ref 里，因为 Proxy 不能包住数字和字符串。',
  },
  {
    id: 'q-template-ref',
    prompt: '模板里使用 ref，要写 .value 吗？',
    choices: ['要，和脚本一样', '不用，模板会自动拆开', '只有对象 ref 才不用', '生产环境才不用'],
    answer: 1,
    explain: '编译模板时会自动读取 ref.value。脚本里必须自己写 .value。',
  },
  {
    id: 'q-torefs',
    prompt: '从 reactive 对象上解构，还想保持响应式，用什么？',
    choices: ['toRaw', 'toRefs', 'markRaw', 'shallowRef'],
    answer: 1,
    explain: '直接解构拿到的是普通值。toRefs 给每个字段一个仍然连着原对象的 ref。',
  },
  {
    id: 'q-priority',
    prompt: 'Vue 3 里，v-if 和 v-for 写在同一个元素上，谁优先？',
    choices: ['v-for', 'v-if', '谁写在前面谁优先', '会自动改写成 computed'],
    answer: 1,
    explain: 'Vue 3 是 v-if 优先，和 Vue 2 相反。过滤应该先做成 computed，不要写在同一个元素上。',
  },
  {
    id: 'q-vmodel',
    prompt: '组件上的 v-model 默认对应什么？',
    choices: [
      'value 和 input',
      'modelValue 和 update:modelValue',
      'visible 和 change',
      'props 和 $emit(\'input\')',
    ],
    answer: 1,
    explain: 'Vue 3 默认是 modelValue。v-model:title 才是 title 和 update:title。defineModel() 就是这套约定的简写。',
  },
  {
    id: 'q-watch',
    prompt: 'watch 默认会立刻执行一次吗？',
    choices: ['会', '不会，除非 immediate', '只有 watchEffect 不会', '生产环境会'],
    answer: 1,
    explain: 'watch 默认等源变化才跑。watchEffect 会立刻跑，并收集里面读到的依赖。',
  },
  {
    id: 'q-keepalive',
    prompt: '被 KeepAlive 缓存的组件切走时，主要走哪个钩子？',
    choices: ['unmounted', 'deactivated', 'beforeCreate', 'onWatcherCleanup'],
    answer: 1,
    explain: '切走是 deactivated，回来是 activated。unmounted 要等缓存被丢掉或 KeepAlive 本身卸载。',
  },
  {
    id: 'q-store',
    prompt: 'storeToRefs 用来包什么？',
    choices: ['只包 actions', 'state 和 getters', '整个 store 变成一个 ref', '只在 Options API 里有用'],
    answer: 1,
    explain: '解构 state、getter 会断开响应式。actions 是函数，可以直接解构。',
  },
  {
    id: 'q-nexttick',
    prompt: 'nextTick 的回调落在什么时机？',
    choices: ['当前调用栈里同步执行', '微任务，这次 DOM 更新之后', 'setTimeout 宏任务', '下一次用户点击'],
    answer: 1,
    explain: '实现用 Promise.then。同一轮里先改状态再 await nextTick()，回调里能读到新 DOM。',
  },
  {
    id: 'q-emits',
    prompt: '子组件用 defineEmits 声明了事件之后，父组件的监听还会自动落到根节点上吗？',
    choices: ['会', '不会', '只有 click 会', '生产环境会'],
    answer: 1,
    explain: '声明过的事件从 fallthrough 里剔除。没声明的监听才可能变成根节点上的原生监听。',
  },
  {
    id: 'q-removed',
    prompt: '下面哪一项是 Vue 3 已经去掉的？',
    choices: ['props', '过滤器 filters', '插槽', 'Teleport'],
    answer: 1,
    explain: 'filters、$on/$off、$listeners 都去掉了。过滤器改成普通函数或 computed。',
  },
  {
    id: 'q-key',
    prompt: '列表 key 用 index，最典型的问题是什么？',
    choices: ['无法渲染', '插入或排序后，组件状态串到别的行', '只能在开发环境使用', '会关闭响应式'],
    answer: 1,
    explain: '同一位置的 key 没变，Vue 会复用那个组件实例。输入框里的内容会留在旧位置。',
  },
]
