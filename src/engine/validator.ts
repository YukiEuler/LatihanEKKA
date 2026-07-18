import type { AnswerSpec, UserAnswer } from '../types'
import { equalRational } from './math'

const cleanDimension = (value: string) => value.toLowerCase().replace(/×/g, 'x').replace(/\s/g, '').replace('by', 'x')

export function validateAnswer(input: UserAnswer, spec: AnswerSpec): boolean {
  if (spec.kind === 'choice') return typeof input === 'string' && input === spec.value
  if (spec.kind === 'dimension') return typeof input === 'string' && cleanDimension(input) === cleanDimension(spec.value)
  if (spec.kind === 'scalar') return typeof input === 'string' && equalRational(input, spec.value, spec.tolerance)
  if (spec.kind === 'vector') {
    return Array.isArray(input) && !Array.isArray(input[0]) && input.length === spec.value.length
      && spec.value.every((value, i) => equalRational(String(input[i]), value))
  }
  return Array.isArray(input) && Array.isArray(input[0]) && input.length === spec.value.length
    && spec.value.every((row, i) => row.length === (input[i] as string[]).length
      && row.every((value, j) => equalRational(String((input[i] as string[])[j]), value)))
}

export function emptyAnswer(spec: AnswerSpec): UserAnswer {
  if (spec.kind === 'vector') return spec.value.map(() => '')
  if (spec.kind === 'matrix') return spec.value.map(row => row.map(() => ''))
  return ''
}

export function displayAnswer(spec: AnswerSpec): string {
  if (spec.kind === 'choice') return spec.options.find(option => option.id === spec.value)?.label ?? spec.value
  if (spec.kind === 'vector') return `(${spec.value.join(', ')})`
  if (spec.kind === 'matrix') return `[${spec.value.map(row => row.join(', ')).join('; ')}]`
  return spec.value
}
