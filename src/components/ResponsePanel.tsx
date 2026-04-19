import type { Response } from "../types"

interface ResponsePanelProps {
  response: Response | null
}

export function ResponsePanel({ response }: ResponsePanelProps) {
  if (!response) {
    return <div className="p-4 text-gray-500">No response yet</div>
  }

  return (
    <div className="p-4">
      <div className="flex gap-4 mb-4">
        <span
          className={`font-bold ${response.status >= 200 && response.status < 300 ? "text-green-500" : "text-red-500"}`}
        >
          {response.status} {response.statusText}
        </span>
        <span>{response.time}ms</span>
        <span>{(response.size / 1024).toFixed(2)} KB</span>
      </div>
      <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
        {JSON.stringify(JSON.parse(response.body || "{}"), null, 2)}
      </pre>
    </div>
  )
}
