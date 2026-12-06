import { z } from 'zod'

export const periods = ['Diario', 'Semanal', 'Mensual'] as const
export const objectiveSchema = z.strictObject({
  id: z.string().min(1).max(100),
  title: z.string().trim().min(1).max(100),
  date: z.iso.date(),
  period: z.enum(periods),
  done: z.boolean(),
  lesson: z.string().max(100).optional(),
})
export type Objective = z.infer<typeof objectiveSchema>

const attemptSchema = z.strictObject({
  id: z.string().min(1).max(100),
  caseId: z.string().min(1).max(100),
  mode: z.enum(['simulacion', 'evaluacion']),
  completedAt: z.iso.datetime(),
  score: z.number().int().min(0),
  answers: z.array(z.number().int().min(0).max(2)).min(1).max(50),
  errors: z.array(z.number().int().min(0).max(49)).max(50),
}).refine(attempt => {
  const errors = new Set(attempt.errors)
  return errors.size === attempt.errors.length
    && attempt.errors.every(index => index < attempt.answers.length)
    && attempt.score + errors.size === attempt.answers.length
}, 'Intento inconsistente')
export type Attempt = z.infer<typeof attemptSchema>

export const progressSchema = z.strictObject({
  version: z.literal(1),
  completed: z.array(z.string().min(1).max(100)).max(2000),
  saved: z.array(z.string().min(1).max(100)).max(2000),
  objectives: z.array(objectiveSchema).max(1000),
  attempts: z.array(attemptSchema).max(10000),
}).refine(data => (
  new Set(data.completed).size === data.completed.length
  && new Set(data.saved).size === data.saved.length
  && new Set(data.objectives.map(item => item.id)).size === data.objectives.length
  && new Set(data.attempts.map(item => item.id)).size === data.attempts.length
), 'Identificadores duplicados')

export type Progress = z.infer<typeof progressSchema>

export function initialProgress(): Progress {
  return {
    version: 1, completed: [], saved: [], attempts: [],
    objectives: [
      { id: 'initial-1', title: 'Evaluación inicial del trauma vascular', lesson: 'trauma', date: '2027-01-04', period: 'Diario', done: false },
      { id: 'initial-2', title: 'Repasar anatomía y fasciotomías', lesson: 'fasciotomias', date: '2027-01-11', period: 'Semanal', done: false },
      { id: 'initial-3', title: 'Discutir niveles de amputación', lesson: 'amputaciones', date: '2027-01-31', period: 'Mensual', done: false },
      { id: 'initial-4', title: 'Reconocer el acceso arterial femoral', lesson: 'accesos', date: '2027-02-04', period: 'Diario', done: false },
      { id: 'initial-5', title: 'Revisar Doppler arterial y venoso', lesson: 'doppler', date: '2027-02-15', period: 'Semanal', done: false },
      { id: 'initial-6', title: 'Interpretar un caso de angio-TAC', lesson: 'angio-tac', date: '2027-02-28', period: 'Mensual', done: false },
    ],
  }
}

export function toggleId(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id]
}

export function readBackup(raw: string): Progress {
  return progressSchema.parse(JSON.parse(raw) as unknown)
}
