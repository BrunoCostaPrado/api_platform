export interface Collection {
  id: string
  name: string
  folders: Folder[]
  requests: Request[]
}

export interface Folder {
  id: string
  name: string
  requests: Request[]
  folders: Folder[]
}

export interface Request {
  id: string
  name: string
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  url: string
  headers: Header[]
  body: string
  auth: AuthConfig
}

export interface Header {
  id: string
  key: string
  value: string
  enabled: boolean
}

export interface AuthConfig {
  type: "none" | "basic" | "bearer" | "apikey"
  username?: string
  password?: string
  token?: string
  apiKey?: string
  apiKeyName?: string
  apiKeyLocation?: "header" | "query"
}

export interface Response {
  status: number
  statusText: string
  headers: Record<string, string>
  body: string
  time: number
  size: number
}
