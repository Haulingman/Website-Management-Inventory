import { createAuthClient } from 'better-auth/react'
import { inferAdditionalFields } from 'better-auth/client/plugins'

// helper so we can inspect during development if the API URL is misconfigured
const authBaseURL = (import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:3001')
if (import.meta.env.MODE === 'development') {
    console.debug('auth-client baseURL:', authBaseURL)
    if (!import.meta.env.VITE_API_URL) {
        console.warn('VITE_API_URL is not defined, falling back to http://localhost:3001')
    }
}

export const authClient = createAuthClient({
    baseURL: authBaseURL,
    plugins: [
        inferAdditionalFields({
            user: {
                department: {
                    type: 'string',
                    required: false,
                },
                role: {
                    type: 'string',
                    required: false,
                },
            },
        }),
    ],
})

export const {
    signIn,
    signUp,
    signOut,
    useSession,
    getSession,
} = authClient
