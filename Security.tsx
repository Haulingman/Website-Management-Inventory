import { useNavigate, Link } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'

export default function Security() {
    const navigate = useNavigate()
    const { data: session } = useSession()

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
                            <button
                                onClick={() => navigate('/settings/profile')}
                                className="flex items-center gap-3 pl-1 cursor-pointer hover:opacity-80 transition-opacity rounded-lg hover:bg-white/5 px-2 py-1"
                                title="Buka Profile"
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
                            </button>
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
                                <div className="flex-1 space-y-8">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">Security & Access</h3>
                                        <p className="text-text-secondary text-sm mt-1">Manage your account security, authentication methods, and active sessions.</p>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                        <div className="bg-surface-dark border border-border-dark rounded-2xl p-6">
                                            <div className="flex items-center justify-between mb-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                        <span className="material-symbols-outlined">lock_reset</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-white font-bold">Password Reset</h4>
                                                        <p className="text-text-secondary text-xs">Update your account password regularly for better security.</p>
                                                    </div>
                                                </div>
                                                <button className="px-4 py-2 border border-border-dark hover:bg-white/5 text-white text-sm font-semibold rounded-xl transition-all">
                                                    Change Password
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-900/50 border border-border-dark/50">
                                                <span className="material-symbols-outlined text-warning text-[18px]">info</span>
                                                <p className="text-xs text-text-secondary">Last changed 4 months ago. We recommend updating your password every 6 months.</p>
                                            </div>
                                        </div>
                                        <div className="bg-surface-dark border border-border-dark rounded-2xl p-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="size-10 rounded-xl bg-success/10 flex items-center justify-center text-success">
                                                        <span className="material-symbols-outlined">verified_user</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-white font-bold">Two-Factor Authentication (2FA)</h4>
                                                        <p className="text-text-secondary text-xs">Add an extra layer of security to your account.</p>
                                                    </div>
                                                </div>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input defaultChecked className="sr-only peer" type="checkbox" />
                                                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                                </label>
                                            </div>
                                        </div>
                                        <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden shadow-sm">
                                            <div className="p-6 border-b border-border-dark flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="size-10 rounded-xl bg-slate-500/10 flex items-center justify-center text-slate-400">
                                                        <span className="material-symbols-outlined">devices</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-white font-bold">Active Sessions</h4>
                                                        <p className="text-text-secondary text-xs">Recent activity on your account from different devices.</p>
                                                    </div>
                                                </div>
                                                <button className="text-danger hover:bg-danger/10 px-4 py-2 rounded-xl text-sm font-semibold transition-all">
                                                    Sign out of all devices
                                                </button>
                                            </div>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left border-collapse">
                                                    <thead>
                                                        <tr className="bg-slate-900/50 text-text-secondary text-xs uppercase tracking-wider">
                                                            <th className="px-6 py-4 font-semibold">Device</th>
                                                            <th className="px-6 py-4 font-semibold">Location</th>
                                                            <th className="px-6 py-4 font-semibold">Status</th>
                                                            <th className="px-6 py-4 font-semibold text-right">Last Login</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="text-sm divide-y divide-border-dark/50">
                                                        <tr className="hover:bg-white/5 transition-colors">
                                                            <td className="px-6 py-4">
                                                                <div className="flex items-center gap-3">
                                                                    <span className="material-symbols-outlined text-text-secondary">laptop_mac</span>
                                                                    <div>
                                                                        <p className="text-white font-medium">MacBook Pro 16"</p>
                                                                        <p className="text-text-secondary text-xs">Chrome on macOS Monterey</p>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 text-text-secondary">San Francisco, USA</td>
                                                            <td className="px-6 py-4">
                                                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-success/20 text-success border border-success/30 uppercase tracking-tight">
                                                                    Current Session
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 text-right text-text-secondary">Just now</td>
                                                        </tr>
                                                        <tr className="hover:bg-white/5 transition-colors">
                                                            <td className="px-6 py-4">
                                                                <div className="flex items-center gap-3">
                                                                    <span className="material-symbols-outlined text-text-secondary">smartphone</span>
                                                                    <div>
                                                                        <p className="text-white font-medium">iPhone 15 Pro</p>
                                                                        <p className="text-text-secondary text-xs">Mobile App v2.4.0</p>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 text-text-secondary">New York, USA</td>
                                                            <td className="px-6 py-4">
                                                                <span className="text-text-secondary text-xs">Active</span>
                                                            </td>
                                                            <td className="px-6 py-4 text-right text-text-secondary">2 hours ago</td>
                                                        </tr>
                                                        <tr className="hover:bg-white/5 transition-colors">
                                                            <td className="px-6 py-4">
                                                                <div className="flex items-center gap-3">
                                                                    <span className="material-symbols-outlined text-text-secondary">desktop_windows</span>
                                                                    <div>
                                                                        <p className="text-white font-medium">Windows Desktop</p>
                                                                        <p className="text-text-secondary text-xs">Firefox on Windows 11</p>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 text-text-secondary">London, UK</td>
                                                            <td className="px-6 py-4">
                                                                <span className="text-text-secondary text-xs">Active</span>
                                                            </td>
                                                            <td className="px-6 py-4 text-right text-text-secondary">Oct 24, 2023 • 09:12 AM</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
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
