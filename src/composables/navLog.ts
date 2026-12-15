import { ref } from 'vue'

export const navLogs = ref<string[]>([])

export function pushNavLog(message: string) {
  const line = `${navLogs.value.length + 1}. ${message}`
  navLogs.value = [line, ...navLogs.value].slice(0, 24)
}

export function clearNavLog() {
  navLogs.value = []
}
