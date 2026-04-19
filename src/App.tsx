import { useState } from "react"
import "./App.css"
import { Sidebar } from "./components/Sidebar"
import { RequestPanel } from "./components/RequestPanel"
import { ResponsePanel } from "./components/ResponsePanel"
import { useStore } from "./hooks/useStore"
import type { Collection, Request, Response } from "./types"

function App() {
  const { collections, setCollections, activeRequestId, setActiveRequestId, loading } = useStore()
  const [openRequests, setOpenRequests] = useState<Request[]>([])
  const [activeRequest, setActiveRequest] = useState<Request | null>(null)
  const [response, setResponse] = useState<Response | null>(null)
  const [splitPosition, setSplitPosition] = useState(50)

  const handleSelectRequest = (request: Request) => {
    const existing = openRequests.find(r => r.id === request.id)
    if (!existing) {
      setOpenRequests([...openRequests, request])
    }
    setActiveRequest(request)
  }

  const handleCloseTab = (requestId: string) => {
    const newOpen = openRequests.filter(r => r.id !== requestId)
    setOpenRequests(newOpen)
    if (activeRequest?.id === requestId) {
      setActiveRequest(newOpen[0] || null)
    }
  }

  const handleExecute = async () => {
    if (!activeRequest) return
    try {
      const result = await window.api.executeRequest(activeRequest)
      setResponse(result as Response)
    } catch (error) {
      console.error("Request failed:", error)
    }
  }

  const handleUpdateRequest = (updated: Request) => {
    setOpenRequests(openRequests.map(r => (r.id === updated.id ? updated : r)))
    if (activeRequest?.id === updated.id) {
      setActiveRequest(updated)
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen">
      <Sidebar
        collections={collections}
        onSelectRequest={handleSelectRequest}
        activeRequestId={activeRequestId}
      />
      <div className="flex-1 flex flex-col">
        {openRequests.length > 0 && (
          <div className="flex border-b">
            {openRequests.map(req => (
              <button
                key={req.id}
                className={`px-4 py-2 text-sm ${activeRequest?.id === req.id ? "bg-white border-b-2 border-blue-500" : "bg-gray-50"}`}
                onClick={() => setActiveRequest(req)}
              >
                {req.name}
                <button
                  onClick={e => {
                    e.stopPropagation()
                    handleCloseTab(req.id)
                  }}
                  className="ml-2"
                >
                  ×
                </button>
              </button>
            ))}
          </div>
        )}
        {activeRequest && (
          <div className="flex-1 flex flex-col" style={{ height: `${splitPosition}%` }}>
            <RequestPanel
              request={activeRequest}
              onUpdate={handleUpdateRequest}
              onExecute={handleExecute}
            />
          </div>
        )}
        {activeRequest && (
          <div className="flex-1 border-t" style={{ height: `${100 - splitPosition}%` }}>
            <ResponsePanel response={response} />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
