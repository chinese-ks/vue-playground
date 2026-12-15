import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import TopicPage from '../pages/TopicPage.vue'
import QuizPage from '../pages/QuizPage.vue'
import NotesPage from '../pages/NotesPage.vue'
import { topics } from '../data/topics'
import { pushNavLog } from '../composables/navLog'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/notes', name: 'notes', component: NotesPage },
    { path: '/quiz', name: 'quiz', component: QuizPage },
    {
      path: '/topics/:id',
      name: 'topic',
      component: TopicPage,
      beforeEnter: (to) => {
        const id = String(to.params.id)
        if (!topics.some((item) => item.id === id)) return '/'
        pushNavLog(`beforeEnter: /topics/${id}`)
      },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to, from) => {
  if (from.matched.length === 0) return
  pushNavLog(`beforeEach: ${from.fullPath} → ${to.fullPath}`)
})

router.afterEach((to) => {
  pushNavLog(`afterEach: ${to.fullPath}`)
  if (to.name === 'topic') {
    const topic = topics.find((item) => item.id === to.params.id)
    document.title = topic ? `${topic.title} · Vue 面试题` : 'Vue 面试题'
    return
  }
  if (to.name === 'quiz') document.title = '自测 · Vue 面试题'
  else if (to.name === 'notes') document.title = '全部解析 · Vue 面试题'
  else document.title = 'Vue 面试题'
})

export default router
