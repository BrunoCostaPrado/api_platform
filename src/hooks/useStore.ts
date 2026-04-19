import { useState, useEffect } from "react"
import type { Collection } from "../types"

declare global {
  interface Window {
    api: {
      getCollections: () => Promise<Collection[]>
      setCollections: (collections: Collection[]) => Promise<void>
      getActiveRequestId: () => Promise<string | null>
      setActiveRequestId: (id: string | null) => Promise<void>
      executeRequest: (request: unknown) => Promise<unknown>
    }
  }
}

export function useStore() {
  const [collections, setCollectionsState] = useState<Collection[]>([])
  const [activeRequestId, setActiveRequestIdState] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const cols = await window.api.getCollections()
        setCollectionsState(cols)
        const id = await window.api.getActiveRequestId()
        setActiveRequestIdState(id)
      } catch (error) {
        console.error("Failed to load store:", error)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const setCollections = async (collections: Collection[]) => {
    setCollectionsState(collections)
    await window.api.setCollections(collections)
  }

  const setActiveRequestId = async (id: string | null) => {
    setActiveRequestIdState(id)
    await window.api.setActiveRequestId(id)
  }

  return {
    collections,
    setCollections,
    activeRequestId,
    setActiveRequestId,
    loading,
  }
}
