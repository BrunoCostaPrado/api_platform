import { ipcRenderer, contextBridge } from 'electron'
import type { Collection } from './store.js'
import type { HttpRequest } from './http-client.js'

interface SetResult {
  success: boolean
  error?: string
}

// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('ipcRenderer', {
  on(...args: Parameters<typeof ipcRenderer.on>) {
    const [channel, listener] = args
    return ipcRenderer.on(channel, (event, ...args) => listener(event, ...args))
  },
  off(...args: Parameters<typeof ipcRenderer.off>) {
    const [channel, ...omit] = args
    return ipcRenderer.off(channel, ...omit)
  },
  send(...args: Parameters<typeof ipcRenderer.send>) {
    const [channel, ...omit] = args
    return ipcRenderer.send(channel, ...omit)
  },
  invoke(...args: Parameters<typeof ipcRenderer.invoke>) {
    const [channel, ...omit] = args
    return ipcRenderer.invoke(channel, ...omit)
  },
})

contextBridge.exposeInMainWorld('api', {
  getCollections: () => ipcRenderer.invoke('store:get-collections'),
  setCollections: (collections: Collection[]): Promise<SetResult> => ipcRenderer.invoke('store:set-collections', collections),
  getActiveRequestId: () => ipcRenderer.invoke('store:get-active-request-id'),
  setActiveRequestId: (id: string | null): Promise<SetResult> => ipcRenderer.invoke('store:set-active-request-id', id),
  executeRequest: (request: HttpRequest) => ipcRenderer.invoke('http:execute', request),
})
