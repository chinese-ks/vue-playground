# Vue 面试题

Vue 3 面试题库。每个专题是一个页面，高频概念配了可以点击的示例。

## 启动

```bash
cd vue-interview
npm install
npm run dev
```

浏览器打开终端里的地址，默认是 `http://127.0.0.1:5174`。

## 页面

- `/` 总览：专题入口、高频题、搜索
- `/topics/:id` 专题：示例在上，题目解析在下
- `/notes` 全部解析
- `/quiz` 12 道选择

左侧「本次导航」是 Vue Router 真实守卫日志。从「Vue Router」专题点到 Pinia，能看到组件被复用时的 `beforeRouteUpdate`。

文字稿在 [`docs/interview-notes.md`](./docs/interview-notes.md)。
