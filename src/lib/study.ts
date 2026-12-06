import type { Attempt } from './model'
import { atlas } from '../content/atlas'
import { cases } from '../content/cases'
import type { ClinicalCase } from '../content/cases'
import { lessons } from '../content/lessons'

export function scoreCase(clinicalCase: ClinicalCase, answers: number[]) {
  if (answers.length !== clinicalCase.questions.length || answers.some(answer => ![0, 1, 2].includes(answer))) {
    throw new Error('Responde todas las preguntas antes de finalizar el caso.')
  }
  const errors = clinicalCase.questions.flatMap((question, index) => answers[index] === question.correct ? [] : [index])
  return { score: answers.length - errors.length, errors }
}

export function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

export const searchEntries = [
  ...lessons.map(lesson => ({
    title: lesson.title, subtitle: lesson.category, path: '/biblioteca/' + lesson.id,
    text: normalize([lesson.title, lesson.category, lesson.summary, ...lesson.sections.map(section => section.title + ' ' + section.text)].join(' ')),
  })),
  ...cases.map(clinicalCase => ({
    title: clinicalCase.title, subtitle: 'Caso clínico · ' + clinicalCase.difficulty, path: '/simulador/' + clinicalCase.id,
    text: normalize([clinicalCase.title, clinicalCase.difficulty, clinicalCase.presentation].join(' ')),
  })),
  { title: 'Atlas vascular · Glosario español-inglés', subtitle: 'Anatomía interactiva', path: '/atlas',
    text: normalize('atlas vascular glosario ' + atlas.flatMap(plate => [plate.title, ...plate.structures.flatMap(item => [item.name, item.english])]).join(' ')) },
  { title: 'Agenda académica', subtitle: 'Planificación', path: '/agenda', text: 'agenda calendario objetivos planificacion' },
  { title: 'Mi progreso', subtitle: 'Historial y copias de seguridad', path: '/progreso', text: 'progreso historial errores importar exportar copia respaldo' },
  { title: 'Consulta de guardia', subtitle: 'Consulta rápida', path: '/guardia', text: 'turno guardia consulta rapida supervivencia emergencias' },
]

export function searchStudy(query: string) {
  const tokens = normalize(query).split(/\s+/).filter(Boolean)
  if (!tokens.length) return []
  return searchEntries.filter(entry => tokens.every(token => entry.text.includes(token))).slice(0, 12)
}

const timeZone = 'America/El_Salvador'
export const localDate = (value: Date) => new Intl.DateTimeFormat('en-CA', { timeZone, dateStyle: 'short' }).format(value)
export const formatDate = (value: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('es-SV', { ...options, timeZone: 'UTC' }).format(new Date(value + 'T12:00:00Z'))

export function reviewDate(attempts: Attempt[], caseId: string) {
  const history = attempts.filter(attempt => attempt.caseId === caseId)
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
  if (!history.length) return undefined
  const firstError = history.findIndex(attempt => attempt.errors.length > 0)
  const streak = firstError === -1 ? history.length : firstError
  const intervals = [1, 3, 7, 14, 30]
  const days = intervals[Math.min(streak, intervals.length - 1)]
  return localDate(new Date(Date.parse(history[0].completedAt) + days * 86_400_000))
}
