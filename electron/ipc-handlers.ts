import { ipcMain } from 'electron'
import { getCollections, setCollections, getActiveRequestId, setActiveRequestId } from './store.js'
import { executeRequest, type HttpRequest, type HttpResponse } from './http-client.js'

export function setupIpcHandlers(): void {
  ipcMain.handle('store:get-collections', () => {
    return getCollections()
  })

  ipcMain.handle('store:set-collections', (_, collections) => {
    try {
      setCollections(collections)
      return { success: true }
    } catch (error) {
      return { success: false, error: String(error) }
    }
  })

  ipcMain.handle('store:get-active-request-id', () => {
    return getActiveRequestId()
  })

  ipcMain.handle('store:set-active-request-id', (_, id: string | null) => {
    try {
      setActiveRequestId(id)
      return { success: true }
    } catch (error) {
      return { success: false, error: String(error) }
    }
  })

  ipcMain.handle('http:execute', async (_, request: HttpRequest): Promise<HttpResponse> => {
    return executeRequest(request)
  })
}