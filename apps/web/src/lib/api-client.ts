const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export class ApiError extends Error {
    status: number
    details?: unknown

    constructor(message: string, status: number, details?: unknown) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.details = details
    }
}

async function handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new ApiError(
            body.error || `Request failed with status ${response.status}`,
            response.status,
            body.details
        )
    }
    return response.json()
}

type RequestOptions = {
    params?: Record<string, string | number | undefined>
    body?: unknown
}

function buildUrl(path: string, params?: Record<string, string | number | undefined>): string {
    const url = new URL(`${API_BASE_URL}${path}`)
    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                url.searchParams.set(key, String(value))
            }
        })
    }
    return url.toString()
}

export const apiClient = {
    async get<T>(path: string, options?: RequestOptions): Promise<T> {
        const url = buildUrl(path, options?.params)
        const response = await fetch(url, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        return handleResponse<T>(response)
    },

    async post<T>(path: string, options?: RequestOptions): Promise<T> {
        const url = buildUrl(path, options?.params)
        const response = await fetch(url, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: options?.body ? JSON.stringify(options.body) : undefined,
        })
        return handleResponse<T>(response)
    },

    async patch<T>(path: string, options?: RequestOptions): Promise<T> {
        const url = buildUrl(path, options?.params)
        const response = await fetch(url, {
            method: 'PATCH',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: options?.body ? JSON.stringify(options.body) : undefined,
        })
        return handleResponse<T>(response)
    },

    async delete<T>(path: string, options?: RequestOptions): Promise<T> {
        const url = buildUrl(path, options?.params)
        const response = await fetch(url, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        return handleResponse<T>(response)
    },
}
