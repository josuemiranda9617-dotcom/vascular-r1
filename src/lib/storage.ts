import { initialProgress, migrateProgress, progressSchema } from './model'
import type { Progress } from './model'

export const databaseName = 'vascular-r1'
const storeName = 'academic'
const key = 'progress'

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(storeName)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(new Error('Cierra las otras ventanas de VASCULAR R1 y vuelve a intentar.'))
  })
}

export async function updateProgress(change?: (current: Progress) => Progress): Promise<Progress> {
  const db = await openDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, change ? 'readwrite' : 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.get(key)
      let next: Progress
      let failure: unknown
      request.onsuccess = () => {
        try {
          const current = request.result === undefined ? initialProgress() : migrateProgress(request.result)
          next = change ? progressSchema.parse(change(current)) : current
          if (change) store.put(next, key)
        } catch (error) {
          failure = error
          transaction.abort()
        }
      }
      transaction.oncomplete = () => resolve(next)
      transaction.onabort = () => reject(failure ?? transaction.error ?? new Error('Operación cancelada'))
    })
  } finally {
    db.close()
  }
}
