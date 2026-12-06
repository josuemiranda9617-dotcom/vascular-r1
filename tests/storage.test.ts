import 'fake-indexeddb/auto'
import { beforeEach, expect, it } from 'vitest'
import { databaseName, updateProgress } from '../src/lib/storage'

beforeEach(async () => {
  await new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(databaseName)
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
})

it('conserva los cambios al volver a abrir la base', async () => {
  await updateProgress(data => ({ ...data, completed: ['trauma'] }))
  expect((await updateProgress()).completed).toEqual(['trauma'])
})

it('serializa escrituras simultáneas sin perder cambios', async () => {
  await Promise.all([
    updateProgress(data => ({ ...data, completed: [...data.completed, 'trauma'] })),
    updateProgress(data => ({ ...data, completed: [...data.completed, 'fasciotomias'] })),
  ])
  expect((await updateProgress()).completed.sort()).toEqual(['fasciotomias', 'trauma'])
})

it('deja intacto el registro si falla la validación de una transacción', async () => {
  await updateProgress(data => ({ ...data, saved: ['trauma'] }))
  await expect(updateProgress(data => ({ ...data, saved: ['trauma', 'trauma'] }))).rejects.toThrow()
  expect((await updateProgress()).saved).toEqual(['trauma'])
})

it('abre progreso de la v0.1 y conserva sus datos al guardar anotaciones', async () => {
  const oldProgress = {
    version: 1, completed: ['trauma'], saved: ['fasciotomias'], objectives: [],
    attempts: [{ id: 'historico', caseId: 'guardia-trauma', mode: 'simulacion', completedAt: '2027-02-01T12:00:00Z', score: 2, answers: [1, 1, 0], errors: [1] }],
  }
  await new Promise<void>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1)
    request.onupgradeneeded = () => request.result.createObjectStore('academic').put(oldProgress, 'progress')
    request.onsuccess = () => { request.result.close(); resolve() }
    request.onerror = () => reject(request.error)
  })
  const migrated = { ...oldProgress, version: 2, annotations: [] }
  expect(await updateProgress()).toEqual(migrated)
  const annotations = [{ lesson: 'trauma', note: 'Repasar reparación', section: 1 }]
  await updateProgress(data => ({ ...data, annotations }))
  expect(await updateProgress()).toEqual({ ...migrated, annotations })
})
