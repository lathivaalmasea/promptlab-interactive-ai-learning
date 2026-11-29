import { modules } from './data/modules'
import { questions, type TestKind } from './data/questions'

export type TestResult = { score: number; correct: number; total: number; answers: number[]; completedAt: string }
export type Reflection = { learned: string; usefulTechnique: string; futureApplication: string }
export type LearningProgress = {
  completedModules: string[]
  startedModules: string[]
  preTestResult: TestResult | null
  postTestResult: TestResult | null
  reflections: Reflection
  drafts: Partial<Record<TestKind, Record<number, number>>>
}

export const key = 'promptlab-progress-v1'
export const defaults = (): LearningProgress => ({
  completedModules: [], startedModules: [], preTestResult: null, postTestResult: null, drafts: {},
  reflections: { learned: '', usefulTechnique: '', futureApplication: '' },
})
const record = (value: unknown): Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? value as Record<string, unknown> : {}
const option = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < 4

export function grade(kind: TestKind, answers: Record<number, number>, completedAt = new Date().toISOString()): TestResult | null {
  const bank = questions[kind]
  const ordered = bank.map((_, index) => answers[index])
  if (!ordered.every(option)) return null
  const correct = bank.filter((question, index) => ordered[index] === question.correct).length
  return { answers: ordered, correct, total: bank.length, score: Math.round(correct / bank.length * 100), completedAt }
}

function restoreResult(kind: TestKind, value: unknown) {
  const { answers, completedAt } = record(value)
  if (!Array.isArray(answers) || answers.length !== questions[kind].length || typeof completedAt !== 'string' || !Number.isFinite(Date.parse(completedAt))) return null
  return grade(kind, answers, completedAt)
}

export function validate(value: unknown): LearningProgress {
  const raw = record(value)
  const completedModules = modules.filter(m => Array.isArray(raw.completedModules) && raw.completedModules.includes(m.id)).map(m => m.id)
  const startedModules = modules.filter(m => Array.isArray(raw.startedModules) && raw.startedModules.includes(m.id)).map(m => m.id)
  const reflection = record(raw.reflections)
  const readText = (name: string) => typeof reflection[name] === 'string' ? reflection[name] : ''
  const drafts: LearningProgress['drafts'] = {}
  for (const kind of ['pre', 'post'] as const) {
    if (kind === 'post' && completedModules.length !== modules.length) continue
    const draft = record(record(raw.drafts)[kind])
    const valid = Object.fromEntries(questions[kind].flatMap((_, i) => option(draft[i]) ? [[i, draft[i]]] : []))
    if (Object.keys(valid).length) drafts[kind] = valid
  }
  return {
    completedModules, startedModules, drafts,
    preTestResult: restoreResult('pre', raw.preTestResult),
    postTestResult: completedModules.length === modules.length ? restoreResult('post', raw.postTestResult) : null,
    reflections: { learned: readText('learned'), usefulTechnique: readText('usefulTechnique'), futureApplication: readText('futureApplication') },
  }
}

export function readProgress() {
  try {
    const raw = localStorage.getItem(key)
    return { progress: raw ? validate(JSON.parse(raw)) : defaults(), error: '' }
  } catch {
    return { progress: defaults(), error: 'Progres lokal gagal dibaca. Sesi ini dimulai dengan data awal.' }
  }
}
export const saveProgress = (value: LearningProgress) => localStorage.setItem(key, JSON.stringify(value))
export const resetProgress = () => localStorage.removeItem(key)
export const canTakePost = (value: LearningProgress) => modules.every(m => value.completedModules.includes(m.id))
export const canCompleteModule = (answer: number | null, correct: number) => answer === correct
export const percent = (value: LearningProgress) => Math.round((modules.filter(m => value.completedModules.includes(m.id)).length + Number(!!value.preTestResult) + Number(!!value.postTestResult)) / (modules.length + 2) * 100)
