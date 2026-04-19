import type { Request } from "../types"

interface RequestPanelProps {
  request: Request
  onUpdate: (request: Request) => void
  onExecute: () => void
}

export function RequestPanel({ request, onUpdate, onExecute }: RequestPanelProps) {
  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        <select
          value={request.method}
          onChange={e => onUpdate({ ...request, method: e.target.value as Request["method"] })}
          className="border rounded px-2"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="PATCH">PATCH</option>
          <option value="DELETE">DELETE</option>
        </select>
        <input
          type="text"
          value={request.url}
          onChange={e => onUpdate({ ...request, url: e.target.value })}
          className="flex-1 border rounded px-2"
          placeholder="Enter URL"
        />
        <button onClick={onExecute} className="bg-blue-500 text-white px-4 rounded">
          Send
        </button>
      </div>
    </div>
  )
}
