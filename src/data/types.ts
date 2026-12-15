import type { Component } from 'vue'

export type Level = '高频' | '进阶' | '原理'

export type AnswerBlock =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'code'; text: string }

export type Question = {
  id: string
  level: Level
  title: string
  blocks: AnswerBlock[]
}

export type Topic = {
  id: string
  group: string
  title: string
  summary: string
  demo?: Component
  questions: Question[]
}

export const p = (text: string): AnswerBlock => ({ kind: 'p', text })
export const ul = (...items: string[]): AnswerBlock => ({ kind: 'ul', items })
export const code = (text: string): AnswerBlock => ({ kind: 'code', text })
