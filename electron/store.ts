import Store from 'electron-store'

interface Collection {
  id: string
  name: string
  requests: unknown[]
}

interface StoreSchema {
  collections: Collection[]
  activeRequestId: string | null
}

const store = new Store<StoreSchema>({
  name: 'api-platform-data',
  defaults: {
    collections: [],
    activeRequestId: null,
  },
})

export function getCollections(): Collection[] {
  return store.get('collections', [])
}

export function setCollections(collections: Collection[]): void {
  store.set('collections', collections)
}

export function getActiveRequestId(): string | null {
  return store.get('activeRequestId', null)
}

export function setActiveRequestId(id: string | null): void {
  store.set('activeRequestId', id)
}

export default store