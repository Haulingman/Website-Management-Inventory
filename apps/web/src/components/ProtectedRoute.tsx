import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useSession } from '../lib/auth-client'

interface ProtectedRouteProps {
    children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { data: session, isPending } = useSession()

    if (isPending) {
        return (
            <div className="min-h-screen bg-background-dark flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="size-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-text-secondary text-sm">Loading...</p>
                </div>
            </div>
        )
    }

    if (!session) {
        return <Navigate to="/login" replace />
    }

    return <>{children}</>
}
