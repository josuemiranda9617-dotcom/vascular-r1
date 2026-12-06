import { describe, expect, it } from 'vitest'
import { cases } from '../src/content/cases'
import { lessons } from '../src/content/lessons'
import { initialProgress, readBackup } from '../src/lib/model'
import { localDate, reviewDate, scoreCase, searchStudy } from '../src/lib/study'

describe('Material académico', () => {
  it('busca por palabras sin depender de tildes o mayúsculas', () => {
    expect(searchStudy('ANATOMIA arterial')).toContainEqual(expect.objectContaining({ path: '/biblioteca/anatomia-arterial' }))
    expect(searchStudy('  ')).toEqual([])
    expect(searchStudy('término inexistente')).toEqual([])
  })

  it('puntúa y conserva los índices de respuestas incorrectas', () => {
    expect(scoreCase(cases[0], [1, 1, 0])).toEqual({ score: 2, errors: [1] })
    expect(() => scoreCase(cases[0], [1, 2])).toThrow()
    expect(() => scoreCase(cases[0], [1, -1, 0])).toThrow()
  })

  it('mantiene vinculados casos y objetivos con temas existentes', () => {
    const ids = new Set(lessons.map(lesson => lesson.id))
    expect(ids.size).toBe(lessons.length)
    expect(new Set(cases.map(item => item.id)).size).toBe(cases.length)
    expect(cases.every(item => ids.has(item.lesson))).toBe(true)
    expect(initialProgress().objectives.every(item => item.lesson && ids.has(item.lesson))).toBe(true)
  })

  it('presenta la fecha de El Salvador cuando UTC ya cambió de día', () => {
    expect(localDate(new Date('2027-01-05T02:00:00Z'))).toBe('2027-01-04')
  })
})

describe('Copias de seguridad', () => {
  it('restaura una copia válida', () => {
    const data = initialProgress()
    expect(readBackup(JSON.stringify(data))).toEqual(data)
  })

  it('rechaza fechas inexistentes, versiones desconocidas y campos ajenos', () => {
    const data = initialProgress()
    expect(() => readBackup(JSON.stringify({ ...data, version: 99 }))).toThrow()
    expect(() => readBackup(JSON.stringify({ ...data, extra: true }))).toThrow()
    expect(() => readBackup(JSON.stringify({ ...data, objectives: [{ ...data.objectives[0], date: '2027-02-29' }] }))).toThrow()
  })

  it('rechaza identificadores repetidos e intentos incoherentes', () => {
    const data = initialProgress()
    expect(() => readBackup(JSON.stringify({ ...data, saved: ['trauma', 'trauma'] }))).toThrow()
    expect(() => readBackup(JSON.stringify({ ...data, attempts: [{ id: 'x', caseId: 'case', mode: 'simulacion', completedAt: '2027-01-01T12:00:00Z', score: 2, answers: [1, 0], errors: [1] }] }))).toThrow()
  })
})

it('amplía el intervalo de repaso con aciertos consecutivos y lo reinicia tras un error', () => {
  const first = {
    id: 'a', caseId: 'guardia-trauma', mode: 'evaluacion' as const,
    completedAt: '2027-01-05T02:00:00Z', score: 1, answers: [1], errors: [],
  }
  const second = { ...first, id: 'b', completedAt: '2027-01-08T02:00:00Z' }
  expect(reviewDate([second, first], first.caseId)).toBe('2027-01-14')
  expect(reviewDate([{ ...second, score: 0, errors: [0] }, first], first.caseId)).toBe('2027-01-08')
  expect(reviewDate([first], 'otro-caso')).toBeUndefined()
})

it('restaura el formato v1 sin perder las selecciones previas', () => {
  const oldBackup = { version: 1, saved: ['trauma'], completed: ['anatomia-arterial'], attempts: [], objectives: [] }
  expect(readBackup(JSON.stringify(oldBackup))).toEqual({ ...oldBackup, version: 2, annotations: [] })
})
