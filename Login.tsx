import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signIn } from '../lib/auth-client'

export default function Login() {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [rememberMe, setRememberMe] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [apiOffline, setApiOffline] = useState(false)

    // simple health-check so we can warn when backend isn't running
    useEffect(() => {
        const base = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
        fetch(`${base}/health`)
            .then((res) => {
                if (!res.ok) throw new Error('unhealthy')
            })
            .catch(() => {
                setApiOffline(true)
            })
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        // basic client-side validation
        if (!email || !password) {
            setError('Email and password are required.')
            return
        }

        setError('')
        setIsLoading(true)

        try {
            const result = await signIn.email({
                email,
                password,
                // the library may ignore unknown props; include rememberMe for completeness
                rememberMe,
            })

            if (result.error) {
                setError(result.error.message || 'Login failed. Please check your credentials.')
            } else {
                navigate('/dashboard')
            }
        } catch (err: any) {
            // network / fetch failures usually throw a TypeError
            if (err instanceof TypeError) {
                setError('Unable to reach the server. Is the API backend running?')
            } else {
                setError('An unexpected error occurred. Please try again.')
            }
            console.error('login error', err)
        } finally {
            setIsLoading(false)
        }
    }

    const loginWithGoogle = async () => {
        setIsLoading(true)
        setError('')
        try {
            await signIn.social({
                provider: "google",
                callbackURL: "/dashboard"
            })
        } catch {
            setError('Failed to login with Google.')
            setIsLoading(false)
        }
    }

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display min-h-screen flex items-center justify-center">
            <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
                {/* Background gradient effects */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px]"></div>
                    <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[100px]"></div>
                </div>

                {/* Login card */}
                <div className="relative z-10 w-full max-w-[440px] flex flex-col bg-white dark:bg-surface-dark rounded-xl shadow-2xl dark:shadow-black/40 border border-slate-200 dark:border-border-dark overflow-hidden">
                    {/* Header */}
                    <div className="flex flex-col items-center pt-10 pb-6 px-8">
                        <div className="mb-6 flex items-center gap-2">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-white">
                                <span className="material-symbols-outlined text-2xl">monitoring</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Budgeting AI</span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-2">Welcome Back</h2>
                        <p className="text-slate-500 dark:text-text-secondary text-center text-sm">Please enter your details to sign in.</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="px-8 pb-10 flex flex-col gap-5">
                        {apiOffline && (
                            <div className="bg-yellow-100 border border-yellow-300 rounded-lg px-4 py-3 text-yellow-800 text-sm font-medium flex items-center gap-2">
                                <span className="material-symbols-outlined text-[18px]">warning</span>
                                Cannot reach API server – start it with `pnpm dev:api` (or run `pnpm dev` from the repo root) and refresh.
                            </div>
                        )}
                        {error && (
                            <div className="bg-danger/10 border border-danger/30 rounded-lg px-4 py-3 text-danger text-sm font-medium flex items-center gap-2">
                                <span className="material-symbols-outlined text-[18px]">error</span>
                                {error}
                            </div>
                        )}
                        {/* Email field */}
                        <label className="flex flex-col gap-1.5">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Email Address</span>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary">
                                    <span className="material-symbols-outlined text-[20px]">mail</span>
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-lg border border-slate-300 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-primary focus:ring-1 focus:ring-primary pl-10 h-11 transition-colors text-sm outline-none"
                                    placeholder="name@company.com"
                                />
                            </div>
                        </label>

                        {/* Password field */}
                        <label className="flex flex-col gap-1.5">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Password</span>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary">
                                    <span className="material-symbols-outlined text-[20px]">lock</span>
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full rounded-lg border border-slate-300 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-primary focus:ring-1 focus:ring-primary pl-10 pr-10 h-11 transition-colors text-sm outline-none"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-300 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showPassword ? 'visibility_off' : 'visibility'}
                                    </span>
                                </button>
                            </div>
                        </label>

                        {/* Remember me & Forgot password */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-background-dark text-primary focus:ring-offset-0 focus:ring-1 focus:ring-primary transition-colors cursor-pointer"
                                />
                                <span className="text-sm text-slate-600 dark:text-text-secondary group-hover:text-slate-900 dark:group-hover:text-slate-300 transition-colors">Remember me</span>
                            </label>
                            <a className="text-sm font-medium text-primary hover:text-primary-hover hover:underline transition-colors" href="#">
                                Forgot password?
                            </a>
                        </div>

                        {/* Login button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="mt-2 w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-medium h-11 rounded-lg transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="size-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>LOGIN</span>
                                    <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
                                </>
                            )}
                        </button>

                        {/* Divider */}
                        <div className="relative flex py-2 items-center">
                            <div className="flex-grow border-t border-slate-200 dark:border-border-dark"></div>
                            <span className="flex-shrink-0 mx-4 text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider font-medium">Or continue with</span>
                            <div className="flex-grow border-t border-slate-200 dark:border-border-dark"></div>
                        </div>

                        {/* Social login buttons */}
                        <div className="grid grid-cols-1 gap-3">
                            <button
                                type="button"
                                onClick={loginWithGoogle}
                                className="flex items-center justify-center gap-2 h-10 rounded-lg border border-slate-200 dark:border-border-dark bg-white dark:bg-background-dark hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                            >
                                <div
                                    className="bg-center bg-no-repeat bg-contain w-5 h-5"
                                    style={{
                                        backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBoLdIaGRdc0gZE9c-Xm927XmZSFV3T41VEEtOTCcyKyyfwZeKs7LI_idoWrcyvHOiIHPgAZCdUdYBXxwiUL45edNkwlRG8DUrA5DcNRaynEolOy85tRjlXIs40MUO2jcOpG5Kxd4yZfZKIry8BtTK6F0YqXcciZQysykag2W5A_DjjdGe4R7GWfq6fqb7R6bCD1Ni_fDaUjGIQWa1KnDC3y0sQQgRH6hXH_pUJshQUl3KDRi2utEip8rEidOvClw3zo56iMQGIqyVy")'
                                    }}
                                    aria-label="Google G logo"
                                ></div>
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Google</span>
                            </button>
                        </div>
                    </form>

                    {/* Footer */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-border-dark py-4 px-8 text-center">
                        <p className="text-sm text-slate-500 dark:text-text-secondary">
                            Don't have an account?{' '}
                            <Link className="font-medium text-primary hover:text-primary-hover hover:underline" to="/register">
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="absolute bottom-6 text-center">
                    <p className="text-xs text-slate-500 dark:text-slate-600">© 2023 Budgeting AI Corp. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}
