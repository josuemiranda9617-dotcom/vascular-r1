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
