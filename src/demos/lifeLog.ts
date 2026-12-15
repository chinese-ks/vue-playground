import { ref } from 'vue'

export const lifeLines = ref<string[]>([])

export function pushLife(message: string) {
  lifeLines.value = [...lifeLines.value, message].slice(-16)
}

export function clearLife() {
  lifeLines.value = []
}
