import type { Collection, Request } from "../types"

interface SidebarProps {
  collections: Collection[]
  onSelectRequest: (request: Request) => void
  activeRequestId: string | null
}

export function Sidebar({ collections, onSelectRequest, activeRequestId }: SidebarProps) {
  return (
    <div className="w-64 border-r bg-gray-50 p-4">
      <h2 className="font-bold mb-4">Collections</h2>
      {collections.length === 0 ? (
        <p className="text-sm text-gray-500">No collections yet</p>
      ) : (
        collections.map(collection => (
          <div key={collection.id} className="mb-2">
            <div className="font-medium">{collection.name}</div>
          </div>
        ))
      )}
    </div>
  )
}
