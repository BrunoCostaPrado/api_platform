export interface HttpRequest {
  id: string
  name: string
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  url: string
  headers: { key: string; value: string; enabled: boolean }[]
  body: string
  auth: {
    type: 'none' | 'basic' | 'bearer' | 'apikey'
    username?: string
    password?: string
    token?: string
    apiKey?: string
    apiKeyName?: string
    apiKeyLocation?: 'header' | 'query'
  }
}

export interface HttpResponse {
  status: number
  statusText: string
  headers: Record<string, string>
  body: string
  time: number
  size: number
}

export async function executeRequest(request: HttpRequest): Promise<HttpResponse> {
  const startTime = Date.now()

  let url: URL
  try {
    url = new URL(request.url)
  } catch (error) {
    return {
      status: 0,
      statusText: 'Invalid URL',
      headers: {},
      body: String(error),
      time: Date.now() - startTime,
      size: 0,
    }
  }

  const headers: Record<string, string> = {}

  for (const header of request.headers) {
    if (header.enabled && header.key) {
      headers[header.key] = header.value
    }
  }

  if (request.auth.type === 'basic' && request.auth.username) {
    const credentials = btoa(`${request.auth.username}:${request.auth.password || ''}`)
    headers['Authorization'] = `Basic ${credentials}`
  } else if (request.auth.type === 'bearer' && request.auth.token) {
    headers['Authorization'] = `Bearer ${request.auth.token}`
  } else if (request.auth.type === 'apikey' && request.auth.apiKey) {
    if (request.auth.apiKeyLocation === 'query') {
      url.searchParams.set(request.auth.apiKeyName || 'api_key', request.auth.apiKey)
    } else {
      headers[request.auth.apiKeyName || 'X-API-Key'] = request.auth.apiKey
    }
  }

  const fetchOptions: RequestInit = {
    method: request.method,
    headers,
  }

  if (['POST', 'PUT', 'PATCH'].includes(request.method) && request.body) {
    fetchOptions.body = request.body
    if (!headers['Content-Type']) {
      headers['Content-Type'] = 'application/json'
    }
  }

  const response = await fetch(url.toString(), fetchOptions)

  const responseBody = await response.text()
  const responseHeaders: Record<string, string> = {}
  response.headers.forEach((value, key) => {
    responseHeaders[key] = value
  })

  const time = Date.now() - startTime
  const size = new Blob([responseBody]).size

  return {
    status: response.status,
    statusText: response.statusText,
    headers: responseHeaders,
    body: responseBody,
    time,
    size,
  }
}