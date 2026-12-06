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
