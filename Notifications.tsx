import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useState } from 'react'
import { signOut, useSession } from '../lib/auth-client'

export default function Notifications() {
    const navigate = useNavigate()
    const location = useLocation()
    const { data: session } = useSession()
    const [emailNotifications, setEmailNotifications] = useState(true)
    const [pushNotifications, setPushNotifications] = useState(true)
    const [overBudgetAlerts, setOverBudgetAlerts] = useState(true)
    const [largeTransactionDetection, setLargeTransactionDetection] = useState(true)
    const [suspiciousActivity, setSuspiciousActivity] = useState(true)
    const [dailySummaries, setDailySummaries] = useState(false)
    const [monthlyReports, setMonthlyReports] = useState(true)

    const handleSignOut = async () => {
        await signOut()
        navigate('/login')
    }

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-hidden">
            <div className="flex h-screen w-full overflow-hidden">
                <aside className="flex w-64 flex-col border-r border-border-dark bg-background-dark h-full flex-shrink-0">
                    <div className="flex h-full flex-col justify-between p-4">
                        <div className="flex flex-col gap-6">
                            <div className="flex gap-3 items-center px-2 py-2">
                                <div className="bg-gradient-to-br from-primary to-indigo-600 rounded-xl size-10 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20">
                                    IM
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white font-bold text-sm">Inventory Management</span>
                                </div>
                            </div>
                            <nav className="flex flex-col gap-1.5">
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/dashboard">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">dashboard</span>
                                    <p className="text-sm font-medium">Dashboard</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/transactions">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">receipt_long</span>
                                    <p className="text-sm font-medium">Transactions</p>
                                </Link>
                                {/* budget links removed */}
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/reports">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">bar_chart</span>
                                    <p className="text-sm font-medium">Reports</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white shadow-md shadow-primary/20 group transition-all duration-200" to="/settings">
                                    <span className="material-symbols-outlined text-[22px]">settings</span>
                                    <p className="text-sm font-semibold">Settings</p>
                                </Link>
                            </nav>
                        </div>
                        <div className="flex flex-col gap-2">
                            <button
                                onClick={handleSignOut}
                                className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-danger hover:bg-danger/10 transition-all duration-200 group"
                            >
                                <span className="material-symbols-outlined text-[20px]">logout</span>
                                <span className="text-sm font-medium">Sign Out</span>
                            </button>
                        </div>
                    </div>
                </aside>
                <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-dark relative">
                    <header className="h-18 min-h-[72px] border-b border-border-dark bg-background-dark/95 backdrop-blur-md px-6 flex items-center justify-between z-20 sticky top-0 shadow-sm">
                        <div className="flex items-center gap-4">
                            <button className="md:hidden text-text-secondary hover:text-white">
                                <span className="material-symbols-outlined">menu</span>
                            </button>
                            <h2 className="text-lg font-bold text-white tracking-tight">System Settings</h2>
                        </div>
                        <div className="flex items-center gap-6">
                            <div
                                className="flex items-center gap-3 pl-1 cursor-pointer hover:opacity-80 transition-opacity rounded-lg hover:bg-white/5 px-2 py-1"
                                onClick={() => navigate('/settings')}
                                title="Buka Profil"
                            >
                                <div className="flex flex-col items-end hidden sm:flex">
                                    <p className="text-white text-sm font-medium leading-none">{session?.user?.name || 'User'}</p>
                                    <p className="text-text-secondary text-xs mt-1">{session?.user?.email || 'Admin'}</p>
                                </div>
                                <div className="relative">
                                    {session?.user?.image ? (
                                        <div className="bg-center bg-no-repeat bg-cover rounded-full size-9 ring-2 ring-border-dark" style={{ backgroundImage: `url(${session.user.image})` }}></div>
                                    ) : (
                                        <div className="bg-primary flex items-center justify-center rounded-full size-9 ring-2 ring-border-dark text-white font-bold text-sm">
                                            {session?.user?.name?.charAt(0) || 'U'}
                                        </div>
                                    )}
                                    <div className="absolute bottom-0 right-0 size-2.5 bg-success rounded-full ring-2 ring-background-dark"></div>
                                </div>
                            </div>
                        </div>
                    </header>
                    <div className="flex-1 overflow-y-auto py-6 pr-6 pl-2 lg:pl-0 scrollbar-thin scrollbar-thumb-border-dark scrollbar-track-transparent">
                        <div className="w-full">
                            <div className="flex flex-col lg:flex-row gap-8">
                                <aside className="lg:w-48 flex-shrink-0">
                                    <nav className="flex flex-col gap-1">
                                        <button
                                            onClick={() => navigate('/settings/profile')}
                                            className={`flex items-center justify-start w-full text-left gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === '/settings/profile' ? 'bg-surface-dark text-white border border-border-dark shadow-sm' : 'text-text-secondary hover:text-white hover:bg-surface-dark border border-transparent'}`}
                                        >
                                            <span className={`material-symbols-outlined text-[20px] ${location.pathname === '/settings/profile' ? 'text-primary' : ''}`}>person</span>
                                            <span className={`text-sm ${location.pathname === '/settings/profile' ? 'font-semibold' : 'font-medium'}`}>Profile</span>
                                        </button>
                                        <button
                                            onClick={() => navigate('/settings')}
                                            className={`flex items-center justify-start w-full text-left gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === '/settings' ? 'bg-surface-dark text-white border border-border-dark shadow-sm' : 'text-text-secondary hover:text-white hover:bg-surface-dark border border-transparent'}`}
                                        >
                                            <span className={`material-symbols-outlined text-[20px] ${location.pathname === '/settings' ? 'text-primary' : ''}`}>group</span>
                                            <span className={`text-sm ${location.pathname === '/settings' ? 'font-semibold' : 'font-medium'}`}>Team Management</span>
                                        </button>
                                        <button
                                            onClick={() => navigate('/settings/categories')}
                                            className={`flex items-center justify-start w-full text-left gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === '/settings/categories' ? 'bg-surface-dark text-white border border-border-dark shadow-sm' : 'text-text-secondary hover:text-white hover:bg-surface-dark border border-transparent'}`}
                                        >
                                            <span className={`material-symbols-outlined text-[20px] ${location.pathname === '/settings/categories' ? 'text-primary' : ''}`}>category</span>
                                            <span className={`text-sm ${location.pathname === '/settings/categories' ? 'font-semibold' : 'font-medium'}`}>Categories</span>
                                        </button>
                                        <button
                                            onClick={() => navigate('/settings/notifications')}
                                            className={`flex items-center justify-start w-full text-left gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === '/settings/notifications' ? 'bg-surface-dark text-white border border-border-dark shadow-sm' : 'text-text-secondary hover:text-white hover:bg-surface-dark border border-transparent'}`}
                                        >
                                            <span className={`material-symbols-outlined text-[20px] ${location.pathname === '/settings/notifications' ? 'text-primary' : ''}`}>notifications</span>
                                            <span className={`text-sm ${location.pathname === '/settings/notifications' ? 'font-semibold' : 'font-medium'}`}>Notifications</span>
                                        </button>
                                        <button
                                            onClick={() => navigate('/settings/security')}
                                            className={`flex items-center justify-start w-full text-left gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === '/settings/security' ? 'bg-surface-dark text-white border border-border-dark shadow-sm' : 'text-text-secondary hover:text-white hover:bg-surface-dark border border-transparent'}`}
                                        >
                                            <span className={`material-symbols-outlined text-[20px] ${location.pathname === '/settings/security' ? 'text-primary' : ''}`}>security</span>
                                            <span className={`text-sm ${location.pathname === '/settings/security' ? 'font-semibold' : 'font-medium'}`}>Security</span>
                                        </button>
                                    </nav>
                                </aside>
                                <div className="flex-1 space-y-6">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">Notification Preferences</h3>
                                        <p className="text-text-secondary text-sm mt-1">Control how and when you receive updates about your financial activities.</p>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                        <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden shadow-sm">
                                            <div className="p-6 border-b border-border-dark">
                                                <h4 className="font-bold text-white flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-primary">send</span>
                                                    Delivery Channels
                                                </h4>
                                            </div>
                                            <div className="divide-y divide-border-dark/50">
                                                <div className="p-6 flex items-center justify-between">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-semibold text-white">Email Notifications</span>
                                                        <span className="text-xs text-text-secondary mt-0.5">Receive summary reports and critical alerts via email.</span>
                                                    </div>
                                                    <button
                                                        className={`toggle-switch ${emailNotifications ? 'toggle-bg-active' : 'toggle-bg-inactive'}`}
                                                        onClick={() => setEmailNotifications(!emailNotifications)}
                                                    >
                                                        <span className={`toggle-dot ${emailNotifications ? 'toggle-dot-active' : 'toggle-dot-inactive'}`}></span>
                                                    </button>
                                                </div>
                                                <div className="p-6 flex items-center justify-between">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-semibold text-white">Push Notifications</span>
                                                        <span className="text-xs text-text-secondary mt-0.5">Get real-time updates on your mobile device or browser.</span>
                                                    </div>
                                                    <button
                                                        className={`toggle-switch ${pushNotifications ? 'toggle-bg-active' : 'toggle-bg-inactive'}`}
                                                        onClick={() => setPushNotifications(!pushNotifications)}
                                                    >
                                                        <span className={`toggle-dot ${pushNotifications ? 'toggle-dot-active' : 'toggle-dot-inactive'}`}></span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden shadow-sm">
                                            <div className="p-6 border-b border-border-dark">
                                                <h4 className="font-bold text-white flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-danger">report_problem</span>
                                                    Critical Alerts
                                                </h4>
                                            </div>
                                            <div className="divide-y divide-border-dark/50">
                                                <div className="p-6 flex items-center justify-between bg-danger/5">
                                                    <div className="flex flex-col">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-sm font-semibold text-white">Over Budget Alerts</span>
                                                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-danger/20 text-danger uppercase tracking-wider">Critical</span>
                                                        </div>
                                                        <span className="text-xs text-text-secondary mt-0.5">Instant notification when a category exceeds its monthly limit.</span>
                                                    </div>
                                                    <button
                                                        className={`toggle-switch ${overBudgetAlerts ? 'toggle-bg-active' : 'toggle-bg-inactive'}`}
                                                        onClick={() => setOverBudgetAlerts(!overBudgetAlerts)}
                                                    >
                                                        <span className={`toggle-dot ${overBudgetAlerts ? 'toggle-dot-active' : 'toggle-dot-inactive'}`}></span>
                                                    </button>
                                                </div>
                                                <div className="p-6 flex items-center justify-between">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-semibold text-white">Large Transaction Detection</span>
                                                        <span className="text-xs text-text-secondary mt-0.5">Alert when a transaction exceeds $5,000 for manual approval.</span>
                                                    </div>
                                                    <button
                                                        className={`toggle-switch ${largeTransactionDetection ? 'toggle-bg-active' : 'toggle-bg-inactive'}`}
                                                        onClick={() => setLargeTransactionDetection(!largeTransactionDetection)}
                                                    >
                                                        <span className={`toggle-dot ${largeTransactionDetection ? 'toggle-dot-active' : 'toggle-dot-inactive'}`}></span>
                                                    </button>
                                                </div>
                                                <div className="p-6 flex items-center justify-between">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-semibold text-white">Suspicious Activity</span>
                                                        <span className="text-xs text-text-secondary mt-0.5">AI-driven alerts for unusual spending patterns or vendor changes.</span>
                                                    </div>
                                                    <button
                                                        className={`toggle-switch ${suspiciousActivity ? 'toggle-bg-active' : 'toggle-bg-inactive'}`}
                                                        onClick={() => setSuspiciousActivity(!suspiciousActivity)}
                                                    >
                                                        <span className={`toggle-dot ${suspiciousActivity ? 'toggle-dot-active' : 'toggle-dot-inactive'}`}></span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden shadow-sm p-6">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                            <span className="material-symbols-outlined">event_note</span>
                                                        </div>
                                                        <div>
                                                            <h4 className="font-bold text-white">Daily Summaries</h4>
                                                            <p className="text-xs text-text-secondary">Sent every morning at 8:00 AM</p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        className={`toggle-switch ${dailySummaries ? 'toggle-bg-active' : 'toggle-bg-inactive'}`}
                                                        onClick={() => setDailySummaries(!dailySummaries)}
                                                    >
                                                        <span className={`toggle-dot ${dailySummaries ? 'toggle-dot-active' : 'toggle-dot-inactive'}`}></span>
                                                    </button>
                                                </div>
                                                <p className="text-xs text-text-secondary leading-relaxed">
                                                    A snapshot of yesterday&apos;s spending, remaining budget balances, and upcoming scheduled payments for the day.
                                                </p>
                                            </div>
                                            <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden shadow-sm p-6">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="size-10 rounded-xl bg-success/10 flex items-center justify-center text-success">
                                                            <span className="material-symbols-outlined">analytics</span>
                                                        </div>
                                                        <div>
                                                            <h4 className="font-bold text-white">Monthly Reports</h4>
                                                            <p className="text-xs text-text-secondary">Sent on the 1st of each month</p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        className={`toggle-switch ${monthlyReports ? 'toggle-bg-active' : 'toggle-bg-inactive'}`}
                                                        onClick={() => setMonthlyReports(!monthlyReports)}
                                                    >
                                                        <span className={`toggle-dot ${monthlyReports ? 'toggle-dot-active' : 'toggle-dot-inactive'}`}></span>
                                                    </button>
                                                </div>
                                                <p className="text-xs text-text-secondary leading-relaxed">
                                                    In-depth analysis of monthly performance, AI-generated savings recommendations, and budget compliance scores.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-3 pt-4">
                                        <button className="px-6 py-2.5 rounded-xl border border-border-dark text-white font-semibold text-sm hover:bg-surface-dark transition-all">
                                            Reset to Default
                                        </button>
                                        <button className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-sm transition-all shadow-lg shadow-primary/20">
                                            Save Changes
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="h-12"></div>
                    </div>
                </main>
            </div>
        </div>
    )
}
