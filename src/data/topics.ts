import type { Topic } from './types'
import { code, p, ul } from './types'
import BuiltinsDemo from '../demos/BuiltinsDemo.vue'
import CommDemo from '../demos/CommDemo.vue'
import ComputedWatchDemo from '../demos/ComputedWatchDemo.vue'
import CoreDemo from '../demos/CoreDemo.vue'
import LifecycleDemo from '../demos/LifecycleDemo.vue'
import PerfDemo from '../demos/PerfDemo.vue'
import PiniaDemo from '../demos/PiniaDemo.vue'
import ReactivityDemo from '../demos/ReactivityDemo.vue'
import RenderDemo from '../demos/RenderDemo.vue'
import RouterDemo from '../demos/RouterDemo.vue'
import SlotsProvideDemo from '../demos/SlotsProvideDemo.vue'
import TemplateDemo from '../demos/TemplateDemo.vue'

export const groupOrder = ['基础', '响应式', '组件', '生态', '原理与性能'] as const

export const topics: Topic[] = [
  {
    id: 'core',
    group: '基础',
    title: 'Vue 是什么',
    summary: '先把定位、Vue 2 / 3 的差别、以及为什么现在用 script setup 讲清楚。',
    demo: CoreDemo,
    questions: [
      {
        id: 'what-is-vue',
        level: '高频',
        title: 'Vue 是什么？还说 MVVM 吗？',
        blocks: [
          p('Vue 是一套用来构建界面的框架。组件根据当前状态描述界面应该长什么样，Vue 负责把 DOM 更新到这个结果。数据从父组件流到子组件。'),
          p('MVVM 是 Vue 1 / 2 时期常用来类比的说法：模板是 View，data 是 Model，Vue 实例把两边接起来。面试可以提，但不要把它当成实现。Vue 3 更准确的说法是：带编译器的组件框架，响应式系统驱动渲染。'),
        ],
      },
      {
        id: 'vue2-vs-vue3',
        level: '高频',
        title: 'Vue 2 和 Vue 3 最该对比哪几件事？',
        blocks: [
          ul(
            '响应式：defineProperty 换成 Proxy，能侦听属性新增和删除，也能覆盖 Map、Set。',
            '入口：new Vue 换成 createApp，每个应用有自己的上下文。',
            '写法：Composition API 和 script setup 成为默认组织方式。',
            '模板：支持多根节点；v-if 比 v-for 优先级更高。',
            '组件 API：.sync 收成 v-model:arg；filters、$on / $off、$listeners 删掉了。',
            '性能：编译期做静态提升、补丁标记和 Block tree，更新时少走静态节点。',
          ),
        ],
      },
      {
        id: 'options-vs-composition',
        level: '高频',
        title: 'Options API 和 Composition API 怎么选？',
        blocks: [
          p('Options 把同一类选项放在一起：data、methods、watch。组件小的时候很好找。逻辑一多，同一件事会散落在几个选项里。'),
          p('Composition 按功能把状态和操作放在一起，也能抽成 composable。TypeScript 类型能跟着函数走，打包时没用到的 API 也更容易摇掉。'),
          p('新代码用 script setup。维护 Vue 2 风格的旧文件时，不必为了统一强行改写。'),
        ],
      },
      {
        id: 'mixin-vs-composable',
        level: '进阶',
        title: 'mixin 为什么被 composable 换掉？',
        blocks: [
          ul(
            'mixin 合并进组件后，数据从哪来不明显。',
            '两个 mixin 的 data、methods 同名会互相覆盖。',
            '类型和来源都难推断。',
            'composable 就是普通函数，返回什么、用了什么，调用处看得一清二楚。每次调用默认各有一份状态。',
          ),
        ],
      },
      {
        id: 'script-setup',
        level: '高频',
        title: 'script setup 编译之后发生了什么？',
        blocks: [
          p('script setup 里的顶层绑定会变成 setup() 的返回值，模板能直接用。引入的组件不用再注册。'),
          p('defineProps、defineEmits、defineModel、defineExpose、defineOptions 是编译宏，不会出现在运行时的导入里。props 在模板和脚本里都是响应式的；Vue 3.5 起，对 props 的解构也会被编译器改写成保持响应式的访问。'),
        ],
      },
    ],
  },
  {
    id: 'reactivity',
    group: '响应式',
    title: 'ref 与 reactive',
    summary: '响应式是几乎每场都会问的部分。重点是 Proxy、ref 的 .value，以及解构和整体替换怎么把响应式弄丢。',
    demo: ReactivityDemo,
    questions: [
      {
        id: 'proxy-vs-define-property',
        level: '原理',
        title: 'Proxy 解决了 defineProperty 的什么问题？',
        blocks: [
          p('Vue 2 在已有的属性上做 getter / setter。后加的属性、删除属性默认侦听不到，数组下标也要靠改写过的数组方法。所以才会有 Vue.set。'),
          p('Vue 3 用 Proxy 包住整个对象，读取时收集依赖，写入时通知。新增、删除、数组下标、Map 和 Set 都能覆盖。Proxy 包不住字符串和数字，所以原始值要用 ref 再包一层。'),
          ul(
            '读属性：track，把当前 effect 记到这个属性的依赖里。',
            '写属性：trigger，把相关 effect 放进调度队列。',
            '组件渲染、computed、watch 都是 effect。',
          ),
        ],
      },
      {
        id: 'ref-vs-reactive',
        level: '高频',
        title: 'ref 和 reactive 怎么选？',
        blocks: [
          ul(
            'ref 能装任何值。脚本里用 .value，模板里自动拆开。',
            'reactive 只能装对象，返回代理。适合一组本来就在一起的字段。',
            '要整体换掉一份数据时用 ref。reactive 的变量一旦被换成另一个对象，模板如果还握着旧代理，就不会更新。',
            '对象放进 ref 后，.value 本身是深层响应式的。拿不准时可以一律用 ref。',
          ),
        ],
      },
      {
        id: 'dot-value',
        level: '高频',
        title: '为什么脚本里要写 .value，模板里不用？',
        blocks: [
          p('ref 是一个带着 value 的对象，这样原始值也能被追踪。模板编译时，编译器知道哪些绑定是 ref，会自动读取 .value。'),
          p('从 reactive 对象上取出一个 ref 属性时也会自动拆开，例如 reactive({ count: ref(0) }).count 是数字。数组元素和 Map 的值不会拆：books[0]、map.get(key) 拿到的仍是 ref。'),
        ],
      },
      {
        id: 'torefs',
        level: '高频',
        title: '解构 reactive 对象之后为什么丢了响应式？',
        blocks: [
          p('解构拿到的是当时的值。对象里的字符串、数字被拷出来之后，和代理没有关系了。'),
          code(`const state = reactive({ name: 'Ada' })
const { name } = state          // 普通字符串
const linked = toRefs(state)   // linked.name 仍是 ref`),
          p('toRef(state, key) 做其中一个字段。要换掉整个对象，把对象放进 ref，而不是去替换 reactive 的绑定。'),
        ],
      },
      {
        id: 'shallow-readonly',
        level: '进阶',
        title: 'shallowRef、markRaw、readonly 各管什么？',
        blocks: [
          ul(
            'shallowRef / shallowReactive 只追踪第一层。大列表、图表实例适合用它，换引用时再更新。',
            'markRaw 标记对象永远不要被转成代理，用来放过第三方类实例。',
            'readonly 挡写入。props 在子组件里就是只读的。',
            'toRaw 拿回代理后面的原始对象，拿出来之后就不要再放进模板。',
          ),
        ],
      },
    ],
  },
  {
    id: 'computed-watch',
    group: '响应式',
    title: 'computed 与 watch',
    summary: '派生数据用 computed。和外部系统打交道、或者要拿旧值时用 watch。',
    demo: ComputedWatchDemo,
    questions: [
      {
        id: 'computed-vs-method',
        level: '高频',
        title: 'computed 和在模板里调用方法有什么区别？',
        blocks: [
          p('computed 第一次被读到才计算，依赖没变就返回缓存。模板里的方法每次渲染都会执行。'),
          p('能写成「由现有状态算出来的值」，就用 computed。不要在里面发请求、改别的状态。可写 computed 用 get / set，适合把输入框接到多个字段上。'),
        ],
      },
      {
        id: 'watch-vs-watcheffect',
        level: '高频',
        title: 'watch 和 watchEffect 怎么选？',
        blocks: [
          ul(
            'watch 要写明听谁，默认不立刻执行，回调里能拿到新值和旧值。',
            'watchEffect 立刻执行，自动收集里面读到的响应式数据，没有旧值。',
            '要在变化时发请求、写存储、通知外部库，用 watch。',
            '只是「用到哪些就跟踪哪些」的同步逻辑，watchEffect 更短。',
            'immediate: true 的 watch 接近 watchEffect，但依然能拿到旧值（第一次旧值是 undefined）。',
          ),
        ],
      },
      {
        id: 'watch-flush',
        level: '进阶',
        title: 'watch 的 flush 和组件更新是什么关系？',
        blocks: [
          ul(
            "默认 flush: 'pre'，组件渲染之前跑。",
            "flush: 'post' 在 DOM 更新之后跑，和 nextTick 里量 DOM 的时机接近。",
            "flush: 'sync' 一改数据就同步跑，容易把一次操作拆成多次更新，少用。",
            'Vue 3.5 的 onWatcherCleanup 必须在 effect 或 watch 回调里同步调用，用来清掉上一次的定时器或订阅。',
          ),
        ],
      },
      {
        id: 'stop-watch',
        level: '进阶',
        title: '侦听器什么时候会停？',
        blocks: [
          p('写在组件 setup 里的 watch / watchEffect，会在组件卸载时停止。如果是在异步回调里创建的，Vue 关联不上这个组件，需要自己拿返回的 stop 函数，或者放进 effectScope。'),
          p('Pinia 用 effectScope 管理一个 store 里的 computed 和订阅，store 被丢掉时一起停掉。'),
        ],
      },
    ],
  },
  {
    id: 'lifecycle',
    group: '基础',
    title: '生命周期',
    summary: '把 Options 的钩子翻译成 onXxx，并说清父子组件的先后。',
    demo: LifecycleDemo,
    questions: [
      {
        id: 'lifecycle-map',
        level: '高频',
        title: '生命周期和 Composition API 怎么对应？',
        blocks: [
          ul(
            'setup 在 beforeCreate 之前执行。没有单独的 beforeCreate / created，那两段逻辑直接写在 setup 里。',
            'beforeMount / mounted → onBeforeMount / onMounted。',
            'beforeUpdate / updated → onBeforeUpdate / onUpdated。',
            'beforeDestroy / destroyed → onBeforeUnmount / onUnmounted。',
            'activated / deactivated 只在 KeepAlive 里出现。',
            'errorCaptured → onErrorCaptured。',
          ),
          p('请求、订阅、第三方实例的创建放 onMounted，清理放对应的 onUnmounted 或 onBeforeUnmount。能用 watch 表达的派生关系，不要塞进 mounted。'),
        ],
      },
      {
        id: 'parent-child-order',
        level: '高频',
        title: '父子组件的创建、更新、卸载顺序？',
        blocks: [
          ul(
            '挂载：父 setup → 父 beforeMount → 子 setup → 子 beforeMount → 子 mounted → 父 mounted。',
            '更新：父 beforeUpdate → 子 beforeUpdate → 子 updated → 父 updated。',
            '卸载：父 beforeUnmount → 子 beforeUnmount → 子 unmounted → 父 unmounted。',
          ),
          p('父组件要量包含子组件的 DOM，得等自己的 mounted，那时子组件已经挂上。默认 watch 是 pre：子组件收到新 prop 之后，watch 会排在这个子组件自己的 beforeUpdate 前面。父组件的 beforeUpdate 更早，因为它要先渲染，把新 prop 传下来。'),
        ],
      },
      {
        id: 'keepalive-hooks',
        level: '进阶',
        title: 'KeepAlive 里 mounted 和 activated 有什么差别？',
        blocks: [
          p('第一次进入会走 mounted。之后切走走 deactivated，切回来走 activated，不会重复 mounted / unmounted。'),
          p('定时器和订阅如果只在 mounted 里创建、unmounted 里销毁，缓存之后切走仍会继续跑。要跟着 activated / deactivated 开关，或者不用 KeepAlive。'),
        ],
      },
    ],
  },
  {
    id: 'template',
    group: '组件',
    title: '模板与指令',
    summary: 'v-if、v-show、列表 key、v-model，以及自定义指令。这些都能在页面上直接看到差异。',
    demo: TemplateDemo,
    questions: [
      {
        id: 'v-if-v-show',
        level: '高频',
        title: 'v-if 和 v-show 怎么选？',
        blocks: [
          p('v-if 是真的不渲染。条件为假时没有对应 DOM，切换时要走创建和销毁，里面的状态也会丢掉。适合很少切换、或者一开始不该创建的内容。'),
          p('v-show 只是 display: none，节点一直在。切换便宜，第一次的渲染成本还是要付。适合频繁开关的面板。'),
        ],
      },
      {
        id: 'v-if-v-for',
        level: '高频',
        title: 'v-if 和 v-for 能写在同一个元素上吗？',
        blocks: [
          p('不要写在一起。Vue 3 里同一元素上 v-if 的优先级更高，拿不到 v-for 的变量，还会多一次无意义的判断。Vue 2 正好相反，v-for 优先，这是迁移时的坑。'),
          p('要过滤就先做成 computed，或者套一层 template：template 上 v-for，内层元素上 v-if。'),
        ],
      },
      {
        id: 'list-key',
        level: '高频',
        title: '列表为什么要 key？为什么不要用 index？',
        blocks: [
          p('key 是 Vue 认出「这还是上次那个节点」的身份。稳定的业务 id 能复用 DOM 和组件状态，也能在排序时移动节点而不是拆掉重建。'),
          p('用 index 时，在头部插入或排序之后，同一位置的 key 没变，组件实例会被复用，输入框里的字会串到别的行。Math.random() 当 key 则每次都是新节点。'),
          p('key 还有第二个用途：故意换 key 让组件整棵重建，比如路由参数变了但组件被复用，需要清空内部状态时。'),
        ],
      },
      {
        id: 'native-v-model',
        level: '高频',
        title: 'v-model 在原生输入上是什么？',
        blocks: [
          code(`<input :value="text" @input="text = $event.target.value" />`),
          p('文本框是 value + input。懒更新的 .lazy 改听 change。复选框是 checked + change。下拉框是 value + change。'),
          p('.number 做数字转换，.trim 去掉两端空白。组件上的 v-model 是另一套约定，见「组件通信」。'),
        ],
      },
      {
        id: 'v-html',
        level: '进阶',
        title: 'v-html 有什么风险？',
        blocks: [
          p('v-html 把字符串当 HTML 插入，不会再走模板编译。字符串如果来自用户，就有 XSS。只渲染可信内容，或先做消毒。能用模板和插值就不要用 v-html。'),
        ],
      },
      {
        id: 'custom-directive',
        level: '进阶',
        title: '自定义指令和组件怎么选？',
        blocks: [
          p('指令适合直接碰这个元素的 DOM：聚焦、点击外部关闭、把第三方库挂到一个节点上。有状态、有模板、要复用界面，用组件。'),
          p('Vue 3 的钩子是 created、beforeMount、mounted、beforeUpdate、updated、beforeUnmount、unmounted。对应 Vue 2 的 bind / inserted / update / componentUpdated / unbind。'),
        ],
      },
    ],
  },
  {
    id: 'communication',
    group: '组件',
    title: '组件通信',
    summary: 'props 向下，emit 向上。v-model、attrs 和 defineExpose 是这道题的后半段。',
    demo: CommDemo,
    questions: [
      {
        id: 'communication-map',
        level: '高频',
        title: '组件之间怎么传数据？',
        blocks: [
          ul(
            '父到子：props。',
            '子到父：emit。不要直接改 props。',
            '父和子要共用一个字段：组件 v-model。',
            '隔了好几层、而且只在这棵子树里用：provide / inject。',
            '和页面结构无关的全局状态：Pinia。',
            '兄弟之间没有共同状态时，把状态抬到最近的父组件，不要用事件总线。',
          ),
          p('Vue 3 去掉了 $on / $off。如果真要做一个跨组件的事件通道，用 mitt 这类库，并把它的范围限制清楚。'),
        ],
      },
      {
        id: 'props-one-way',
        level: '高频',
        title: '为什么不能在子组件里改 props？',
        blocks: [
          p('props 的来源是父组件。子组件改掉的话，数据有了两个主人，父组件一下次渲染又会盖回来。对象型 props 改里面的字段，技术上会改到父组件的数据，更难查。'),
          p('子组件要改，就 emit 出去让父组件改；或者父组件用 v-model 把更新权交回来。本地草稿用自己的 ref，需要时再从 props 同步。'),
        ],
      },
      {
        id: 'component-v-model',
        level: '高频',
        title: '组件上的 v-model 和 defineModel 是什么？',
        blocks: [
          code(`<!-- 父 -->
<NameField v-model="name" />
<NameField v-model:title="title" />

<!-- 子 script setup -->
const model = defineModel<string>()
const title = defineModel<string>('title')`),
          p('默认名字是 modelValue，事件是 update:modelValue。v-model:title 就是 title + update:title。defineModel 返回一个 ref，读和写都会走到这对 props / emit 上。'),
          p('Vue 2 的 .sync 就是现在的 v-model:arg。一个组件可以有多个 v-model。'),
        ],
      },
      {
        id: 'attrs-fallthrough',
        level: '进阶',
        title: '未声明的属性会落到哪里？',
        blocks: [
          p('没有在 props 或 emits 里声明的属性、监听，会落到单个根节点上，叫做 fallthrough。class 和 style 会合并，不会整段覆盖。'),
          p('用 useAttrs() 读取，再手动绑到内部的 input。不想自动落下去，就 inheritAttrs: false。'),
          p('多根节点时 Vue 不知道该落到哪一个，会给出警告。要么留一个根，要么关掉继承再手动绑。声明过的 emits 不会再变成根节点上的原生监听。'),
        ],
      },
      {
        id: 'define-expose',
        level: '进阶',
        title: '为什么 script setup 里要 defineExpose？',
        blocks: [
          p('script setup 的绑定默认是封闭的。父组件拿 template ref 时，只能看到 defineExpose 出去的方法。'),
          p('这是为了让组件的公开面小一点。能用 props 和 emit 解决的，不必暴露方法。聚焦、滚动、让第三方实例执行命令，才适合 expose。'),
        ],
      },
    ],
  },
  {
    id: 'slots',
    group: '组件',
    title: '插槽与 provide',
    summary: '插槽决定「这块长什么样」，provide 决定「这棵子树共享哪份数据」。',
    demo: SlotsProvideDemo,
    questions: [
      {
        id: 'slot-kinds',
        level: '高频',
        title: '插槽有几种？作用域插槽的数据往哪边流？',
        blocks: [
          ul(
            '默认插槽：子组件里的 <slot />。',
            '具名插槽：<slot name="header" />，父组件用 #header。',
            '作用域插槽：子组件把数据绑在 slot 上，父组件用 #row="{ item }" 接住。',
          ),
          p('作用域插槽的数据在子组件，展示方式由父组件决定。列表组件最常见：子组件负责循环和 key，每一行怎么画交给外面。'),
        ],
      },
      {
        id: 'slot-function',
        level: '原理',
        title: '插槽在运行时是什么？',
        blocks: [
          p('Vue 3 的插槽是函数。普通插槽是 () => vnode，作用域插槽是 (props) => vnode。$scopedSlots 已经并进 $slots。'),
          p('插槽函数在父组件的渲染里执行。父组件更新时，不稳定的插槽会让子组件也跟着更新。这是「子组件 props 没变却更新了」的常见原因。'),
        ],
      },
      {
        id: 'provide-inject',
        level: '高频',
        title: 'provide / inject 适合什么？怎么保持响应式？',
        blocks: [
          p('适合主题、表单上下文、树状组件这种「只有这棵子树关心」的数据。provide 的查找沿组件父链走，不看 DOM 被 Teleport 到了哪里。'),
          code(`const theme = ref('light')
provide('theme', theme)`),
          p('要传响应式，就提供 ref 或 reactive，不要 provide(theme.value) 把当时的字符串发出去。inject 之后不要改不属于你的数据，除非这就是上下文设计好的更新方式。app.provide 可以给整个应用一份。'),
        ],
      },
      {
        id: 'provide-vs-pinia',
        level: '进阶',
        title: 'provide 和 Pinia 怎么选？',
        blocks: [
          p('只在一棵组件树里使用、离开这棵树就没意义的，用 provide。多个页面都要读、和当前组件树无关的，用 Pinia。'),
          p('provide 跟着组件走，组件卸载就没了。Pinia 的 store 挂在应用上，页面换了还在，直到你主动丢掉它。'),
        ],
      },
    ],
  },
  {
    id: 'builtins',
    group: '组件',
    title: '内置组件',
    summary: 'KeepAlive、Teleport、动态组件，以及异步组件怎么讲才准确。',
    demo: BuiltinsDemo,
    questions: [
      {
        id: 'teleport',
        level: '高频',
        title: 'Teleport 改变了什么，没改变什么？',
        blocks: [
          p('它只改 DOM 挂载点，常用来把弹层挂到 body，避开 overflow 和层叠上下文。组件的父级、provide、emit 仍然沿组件树走。'),
          p('原生 DOM 事件沿真实 DOM 冒泡，所以挂到 body 之后，父元素上的 click 监听收不到它。disabled 可以暂时不搬走。'),
        ],
      },
      {
        id: 'keepalive',
        level: '高频',
        title: 'KeepAlive 怎么缓存，include 和 max 做什么？',
        blocks: [
          p('KeepAlive 把切走的组件实例留着，而不是卸载。include / exclude 按组件的 name 匹配，script setup 需要 defineOptions({ name })，只靠文件名不可靠。'),
          p('max 是缓存个数上限，多出来的按最久未使用丢掉。缓存是用内存换切换速度，不要无限制地缓存大页面。'),
        ],
      },
      {
        id: 'dynamic-component',
        level: '进阶',
        title: '动态组件怎么写？什么时候加 key？',
        blocks: [
          code(`<KeepAlive>
  <component :is="current" />
</KeepAlive>`),
          p(':is 可以是组件对象、名字或标签名。同一位置换组件时，Vue 会卸载旧的、挂上新的。如果两个不同状态共用同一个组件，要另加 key，否则实例会被复用，内部输入还留着。'),
        ],
      },
      {
        id: 'async-suspense',
        level: '进阶',
        title: '异步组件和 Suspense 面试里怎么讲？',
        blocks: [
          p('defineAsyncComponent(() => import(\'./Panel.vue\')) 把组件拆出去，第一次用到才加载。可以配 loading、error 和超时。路由懒加载是同一件事的路由版。'),
          p('Suspense 用来等子树里的异步依赖（异步 setup、异步组件）就绪，没就绪时显示 #fallback。它能用，但面试里说明「我知道它在等什么」即可，不必把它说成所有数据请求的标准写法。普通接口用 watch 或数据请求库更常见。'),
        ],
      },
    ],
  },
  {
    id: 'router',
    group: '生态',
    title: 'Vue Router',
    summary: '守卫顺序最容易被问倒。左侧「本次导航」就是这个项目里真实触发的日志。',
    demo: RouterDemo,
    questions: [
      {
        id: 'hash-vs-history',
        level: '高频',
        title: 'hash 和 history 怎么选？',
        blocks: [
          ul(
            'createWebHashHistory：地址在 # 后面，服务器不用配合，刷新不会 404。',
            'createWebHistory：地址干净。服务器要把未知路径回落到 index.html，否则刷新直接 404。',
            'createMemoryHistory：没有地址栏，给测试和没有浏览器地址的环境用。',
          ),
        ],
      },
      {
        id: 'guard-order',
        level: '高频',
        title: '一次导航里，守卫按什么顺序走？',
        blocks: [
          ul(
            '离开的组件：beforeRouteLeave。',
            '全局 beforeEach。',
            '被复用的组件：beforeRouteUpdate。参数变了但组件实例还是同一个时走这里。',
            '要进入的路由配置：beforeEnter。',
            '异步组件解析完之后，进入的组件：beforeRouteEnter。这时还没有组件实例。',
            '全局 beforeResolve。',
            '确认导航，全局 afterEach。afterEach 改不了这次导航。',
            '然后才更新 DOM。',
          ),
          p('在这个项目里，从一个专题点到另一个专题，能看到 beforeRouteUpdate，看不到 beforeRouteLeave。点到「自测」才会离开 TopicPage。beforeEnter 只在从别的路由记录进来时出现，专题之间切换不会再走它。'),
        ],
      },
      {
        id: 'router-next',
        level: '进阶',
        title: 'Vue Router 4 还写 next 吗？',
        blocks: [
          p('组件里优先用返回值。return false 取消，return { name: \'login\' } 或 return \'/login\' 重定向。第三方 beforeEach 如果还要调用 next，就不要混用返回值。'),
          p('router.push 返回 Promise。重复导航、被守卫取消，不一定抛异常，而是给出一个失败结果。要用 isNavigationFailure 判断，不要把所有 reject 都当成程序错误。'),
        ],
      },
      {
        id: 'route-params',
        level: '高频',
        title: 'params 变了，组件为什么不重建？',
        blocks: [
          p('从 /topics/router 到 /topics/pinia 用的是同一个路由组件，Vue Router 会复用实例，mounted 不会再来一次。要在 onBeforeRouteUpdate 或 watch(() => route.params.id) 里接新参数。'),
          p('params 应该是路径的一部分，例如 /users/1。query 是 ?page=2 这种可有可无的筛选。刷新后两者都还在地址栏里，但 params 必须先在路由表里声明。'),
          code(`{ path: '/users/:id', component: () => import('./UserPage.vue') }`),
        ],
      },
    ],
  },
  {
    id: 'pinia',
    group: '生态',
    title: 'Pinia',
    summary: 'Pinia 是 Vue 官方现在的应用级状态库。和 Vuex 的差别、storeToRefs 是两道必问题。',
    demo: PiniaDemo,
    questions: [
      {
        id: 'pinia-vs-vuex',
        level: '高频',
        title: 'Pinia 相对 Vuex 少了什么？',
        blocks: [
          ul(
            '没有 mutations。同步和异步都写在 action 里。',
            '没有 modules 和 namespaced。每个 store 是平的，store 之间直接调用。',
            '没有 Vuex 那种麻烦的类型包装，setup store 的类型就是返回值的类型。',
            '离开组件也能用，只要 app 已经 use 过 pinia。',
          ),
        ],
      },
      {
        id: 'pinia-pieces',
        level: '高频',
        title: 'state、getter、action 分别对应什么？',
        blocks: [
          p('setup 写法里：ref / reactive 是 state，computed 是 getter，普通函数是 action。action 里可以 async，也可以调用别的 store。'),
          p('getter 和 computed 一样有缓存。不要把请求结果塞进一堆互相拷贝的 state，能算出来的放 getter。'),
        ],
      },
      {
        id: 'store-to-refs',
        level: '高频',
        title: '为什么解构 store 要用 storeToRefs？',
        blocks: [
          p('从 store 上直接解构 state 或 getter，拿到的是当时的值，后面的更新和你断开了。storeToRefs 把它们重新变成 ref。'),
          p('action 是函数，可以直接解构，不要放进 storeToRefs。模板里一直写 store.count 也可以，那是对响应式对象的属性访问，不会断。'),
        ],
      },
    ],
  },
  {
    id: 'render',
    group: '原理与性能',
    title: '编译与更新',
    summary: '虚拟 DOM 不是「比真实 DOM 快」这么简单。Vue 3 快在编译器告诉运行时哪些地方会变。',
    demo: RenderDemo,
    questions: [
      {
        id: 'virtual-dom',
        level: '原理',
        title: '虚拟 DOM 做什么？Vue 3 为什么还很快？',
        blocks: [
          p('虚拟 DOM 是用普通对象描述这次界面。更新时先对比新旧对象，再去改真实 DOM。对比本身也有成本，所以「用了虚拟 DOM 就更快」不成立。'),
          p('Vue 3 的模板是编译过的。静态节点提到渲染函数外面，动态节点带上补丁标记，Block 把动态节点收成一张短名单。更新时优先看这张名单，而不是把整棵树无差别走一遍。'),
        ],
      },
      {
        id: 'diff-lis',
        level: '原理',
        title: '列表 diff 为什么要提最长递增子序列？',
        blocks: [
          p('同一层的子节点按 key 对齐之后，Vue 要决定哪些节点移动、哪些新增、哪些删除。已经相对有序的那一段可以留在原地。'),
          p('最长递增子序列就是「已经有序、不用动」的那部分下标。不在这个序列里的节点才需要移动。目标是少做 DOM 搬移，不是把算法名字背下来。'),
        ],
      },
      {
        id: 'patch-flags',
        level: '原理',
        title: 'PatchFlag、静态提升、Block 各干什么？',
        blocks: [
          ul(
            '静态提升：不变的节点创建一次，每次渲染复用同一个 vnode。',
            '补丁标记：TEXT 1、CLASS 2、STYLE 4、PROPS 8。更新时只处理标记过的那一种事。',
            'Block：一个块记下自己的动态子节点。父块更新时可以直接走到这些节点。',
            '预字符串化：一大段纯静态 HTML 可以变成字符串，挂载时一次性插入。',
          ),
        ],
      },
      {
        id: 'update-path',
        level: '原理',
        title: '从改一个 ref 到 DOM 变化，中间发生了什么？',
        blocks: [
          ul(
            '改 ref.value 或响应式字段，trigger 找到依赖它的 effect。',
            '组件的渲染 effect 被放进队列。同一轮里的多次修改会合并。',
            '微任务里刷新队列，组件重新执行渲染函数，得到新的 vnode。',
            'patch 对比新旧 vnode，按补丁标记改 DOM。子组件如果 props 没变、插槽也稳定，可以跳过自己的渲染。',
            '这轮 DOM 更新之后，才轮到 nextTick 回调和 flush 为 post 的 watch。',
          ),
          p('这也是 Vue 和 React 的一个差别：React 父组件函数重新执行时，子组件函数默认也会执行。Vue 子组件有自己的 effect，props 不变通常不会跟着重跑。'),
        ],
      },
    ],
  },
  {
    id: 'perf',
    group: '原理与性能',
    title: 'nextTick 与性能',
    summary: 'nextTick 用来在这次 DOM 更新之后读布局。性能题先讲更新从哪来，再讲缓存和拆分。',
    demo: PerfDemo,
    questions: [
      {
        id: 'next-tick',
        level: '高频',
        title: 'nextTick 是什么时候用的？',
        blocks: [
          p('Vue 异步更新 DOM。你在同步代码里改完状态，立刻去读 offsetWidth、scrollHeight，读到的还是旧的。await nextTick() 会排到这次渲染之后。'),
          p('实现上用 Promise.then，所以是微任务，比 setTimeout 早。它不负责「让数据变响应式」，只负责「等这一轮视图提交」。量布局、让新出现的输入框聚焦、通知一个要读 DOM 的库，是典型场景。'),
          code(`label.value = '变长之后的文字'
const stale = box.value.offsetWidth
await nextTick()
const fresh = box.value.offsetWidth`),
        ],
      },
      {
        id: 'shallow-large',
        level: '进阶',
        title: '大列表、大对象怎么避免多余更新？',
        blocks: [
          ul(
            '超长列表做分页或虚拟滚动，不要一次挂几千个组件。',
            '只整体替换、不改内部字段的数据用 shallowRef。改完替换引用，或在确实需要时 triggerRef。',
            '图表、地图、编辑器实例用 markRaw，不要让 Vue 去遍历它们的内部字段。',
            '列表项用稳定 key。筛选先做成 computed，不要在模板里现算重活。',
          ),
        ],
      },
      {
        id: 'perf-list',
        level: '进阶',
        title: '性能优化题可以怎么收尾？',
        blocks: [
          ul(
            '先用开发者工具看是渲染次数多，还是某一次渲染太重。不要先撒 v-memo。',
            '路由和重组件用异步组件拆包。',
            '昂贵但经常切换的子树可以用 KeepAlive，并加上 max。',
            'v-once 只渲染一次。v-memo="[id, selected]" 在依赖没变时复用上次的子树，适合大列表里只有选中项在变。',
            '对象型 props 不要在模板里每次现写一个新对象，否则子组件会认为 props 变了。',
          ),
        ],
      },
    ],
  },
]

export function groupedTopics() {
  return Object.fromEntries(
    groupOrder.map((group) => [group, topics.filter((item) => item.group === group)]),
  ) as Record<(typeof groupOrder)[number], Topic[]>
}

export function questionStats() {
  const total = topics.reduce((sum, topic) => sum + topic.questions.length, 0)
  const hot = topics.reduce(
    (sum, topic) => sum + topic.questions.filter((item) => item.level === '高频').length,
    0,
  )
  return { total, hot, topics: topics.length }
}

export const hotQuestions = topics.flatMap((topic) =>
  topic.questions.filter((item) => item.level === '高频').map((item) => ({ topic, item })),
)
