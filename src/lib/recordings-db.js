/**
 * Audio recordings live in IndexedDB (they are too big for localStorage).
 * One blob per speaking session, keyed by the session id.
 */
const DB_NAME = 'toefl-lab'
const STORE = 'recordings'

let dbPromise = null

function openDb() {
  dbPromise ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => {
      dbPromise = null
      reject(request.error)
    }
  })
  return dbPromise
}

async function run(mode, action) {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const request = action(tx.objectStore(STORE))
    tx.oncomplete = () => resolve(request.result)
    tx.onerror = () => reject(tx.error)
    tx.onabort = () => reject(tx.error)
  })
}

export const saveRecording = (id, blob) => run('readwrite', (store) => store.put(blob, id))
export const getRecording = (id) => run('readonly', (store) => store.get(id))
export const deleteRecording = (id) => run('readwrite', (store) => store.delete(id))
