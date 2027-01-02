// The image model has no size setting, so portraits are shrunk here. They are
// kept in IndexedDB, as images would quickly fill localStorage.
const SIZE = 512
const DATABASE = 'heronym'
const STORE = 'portraits'

export async function shrinkPortrait(base64: string): Promise<Blob> {
  const image = new Image()
  image.src = `data:image/jpeg;base64,${base64}`
  await image.decode()

  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Could not resize the portrait.')
  context.imageSmoothingQuality = 'high'
  context.drawImage(image, 0, 0, SIZE, SIZE)

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Could not resize the portrait.'))),
      'image/jpeg',
      0.85,
    )
  })
}

function run<T>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const opening = window.indexedDB.open(DATABASE, 1)
    opening.onupgradeneeded = () => opening.result.createObjectStore(STORE)
    opening.onerror = () => reject(opening.error)
    opening.onsuccess = () => {
      const database = opening.result
      const transaction = database.transaction(STORE, mode)
      const request = action(transaction.objectStore(STORE))
      transaction.oncomplete = () => {
        database.close()
        resolve(request.result)
      }
      transaction.onabort = () => {
        database.close()
        reject(transaction.error)
      }
    }
  })
}

export async function loadPortrait(name: string): Promise<Blob | null> {
  try {
    return (await run<Blob | undefined>('readonly', (store) => store.get(name))) ?? null
  } catch (error) {
    console.warn('The portrait could not be read.', error)
    return null
  }
}

export async function savePortrait(name: string, portrait: Blob): Promise<void> {
  try {
    await run('readwrite', (store) => store.put(portrait, name))
  } catch (error) {
    console.warn('The portrait could not be saved.', error)
  }
}
