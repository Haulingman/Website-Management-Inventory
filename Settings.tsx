import { useNavigate, Link, useLocation } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'

export default function Settings() {
    const navigate = useNavigate()
    const location = useLocation()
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
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname === '/dashboard' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/dashboard">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">dashboard</span>
                                    <p className="text-sm font-medium">Dashboard</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/transactions">
                                    <span className="material-symbols-outlined text-[22px]">inventory</span>
                                    <p className="text-sm font-medium">Transactions</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/transactions/add">
                                    <span className="material-symbols-outlined text-[22px]">add_box</span>
                                    <p className="text-sm font-medium">Add Transaction</p>
                                </Link>
                                {/* budget links removed */}
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname === '/reports' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/reports">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">bar_chart</span>
                                    <p className="text-sm font-medium">Reports</p>
                                </Link>
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname.startsWith('/settings') ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/settings">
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
                            <button
                                onClick={() => navigate('/settings/profile')}
                                className="text-text-secondary hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
                                title="Profile"
                            >
                                <span className="material-symbols-outlined">person</span>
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
                                <div className="flex-1 space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-white">Team Management</h3>
                                            <p className="text-text-secondary text-sm mt-1">Manage your team members and their access levels.</p>
                                        </div>
                                        <button className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-primary/20">
                                            <span className="material-symbols-outlined text-[20px]">add</span>
                                            Add Member
                                        </button>
                                    </div>
                                    <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden shadow-sm">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-slate-900/50 text-text-secondary text-xs uppercase tracking-wider">
                                                        <th className="p-5 font-semibold">User</th>
                                                        <th className="p-5 font-semibold">Role</th>
                                                        <th className="p-5 font-semibold">Email</th>
                                                        <th className="p-5 font-semibold">Status</th>
                                                        <th className="p-5 font-semibold text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-sm divide-y divide-border-dark/50">
                                                    <tr className="hover:bg-white/5 transition-colors group">
                                                        <td className="p-5">
                                                            <div className="flex items-center gap-3">
                                                                <img alt="Avatar" className="size-10 rounded-full border border-border-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIcbst7krqhz6Gw3porumH6pZkpVVbQfYpzM6l214F_dmAevpCv-86tJqAraFW-uu1f0oWAJYtmNhMC47hm2qI0u5YVWAtpKSBHc-Lqgj-U0uPGN2We98cOu3b-Tun2TACtmsmNVh142fqa8dvW3UYHht3PGuDR1CBUYByytiH8OFN-HmLCmwfYTSU4i8wcPVkwddgd2FA0wUYuPNZo3v2lx4WhW-u2eqBaZqR9DbKHqISXKszBbl86G89e1eNIeF1qd_tO_7IjwWU" />
                                                                <div>
                                                                    <p className="text-white font-medium">Alex Morgan</p>
                                                                    <p className="text-text-secondary text-xs italic">Owner</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="p-5">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                                                                Admin
                                                            </span>
                                                        </td>
                                                        <td className="p-5 text-text-secondary">alex.morgan@financecorp.com</td>
                                                        <td className="p-5">
                                                            <span className="inline-flex items-center gap-1.5 text-success text-xs font-medium">
                                                                <span className="size-1.5 rounded-full bg-success"></span>
                                                                Active
                                                            </span>
                                                        </td>
                                                        <td className="p-5 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button className="p-2 text-text-secondary hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                                </button>
                                                                <button className="p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors">
                                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    <tr className="hover:bg-white/5 transition-colors group">
                                                        <td className="p-5">
                                                            <div className="flex items-center gap-3">
                                                                <img alt="Avatar" className="size-10 rounded-full border border-border-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIK_nP7fN9dkFWiDqaGPkhNi84jMTmbwmve52YTNHpIlrxlLWTePRwk3PJUms0DgPanYdFmyRKh9fSD2oxj4e5tsIveUFqQz_7DJxnbgRNoM9SET3IAzE7qnUSiNT_ZqLWccyyVEYV3iDnEuAOUWs_0_DcfM1yjJc4Uo5pnk3H3UWLFJuWeUIdHlb1UAvaM-j2JPPnA5KRt4O6_FUxzmxxt7lV3nNdRFIuMjH4CPdjODQ0V3Nvwkzh6BKkl6yANgAiIzQQb19VvIEi" />
                                                                <div>
                                                                    <p className="text-white font-medium">Sarah Jenkins</p>
                                                                    <p className="text-text-secondary text-xs italic">Lead Analyst</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="p-5">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                                                Finance
                                                            </span>
                                                        </td>
                                                        <td className="p-5 text-text-secondary">s.jenkins@financecorp.com</td>
                                                        <td className="p-5">
                                                            <span className="inline-flex items-center gap-1.5 text-success text-xs font-medium">
                                                                <span className="size-1.5 rounded-full bg-success"></span>
                                                                Active
                                                            </span>
                                                        </td>
                                                        <td className="p-5 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button className="p-2 text-text-secondary hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                                </button>
                                                                <button className="p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors">
                                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    <tr className="hover:bg-white/5 transition-colors group">
                                                        <td className="p-5">
                                                            <div className="flex items-center gap-3">
                                                                <img alt="Avatar" className="size-10 rounded-full border border-border-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjvyPKTMYVHyQnstwXHlCFK4nq4wTafqhFuk5KopFyI-v2R4-ZZuQHKjeNAdqtLEV66VaenlKVwgZmWJ5wwe1tyY5ThQJlZtxyu5tjGh1tFaj2ALuBI3rhxrwE86BgEhiCBUw_U9cHSzDW4v1cXh9zrWhWVK_tSHUtdTN0LYduEKGX-fpAJ_Q4WTzqfrSb-a24Cwndw4nDqNduThGXrvBY3A41wcVylqeev1IL6BmOOFXychVZ4WZCO9unc7WAu6aVx6GdpJMYO0r5" />
                                                                <div>
                                                                    <p className="text-white font-medium">Michael Chen</p>
                                                                    <p className="text-text-secondary text-xs italic">Operations</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="p-5">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-500/10 text-slate-400 border border-slate-500/20">
                                                                Staff
                                                            </span>
                                                        </td>
                                                        <td className="p-5 text-text-secondary">m.chen@financecorp.com</td>
                                                        <td className="p-5">
                                                            <span className="inline-flex items-center gap-1.5 text-success text-xs font-medium">
                                                                <span className="size-1.5 rounded-full bg-success"></span>
                                                                Active
                                                            </span>
                                                        </td>
                                                        <td className="p-5 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button className="p-2 text-text-secondary hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                                </button>
                                                                <button className="p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors">
                                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    <tr className="hover:bg-white/5 transition-colors group">
                                                        <td className="p-5">
                                                            <div className="flex items-center gap-3">
                                                                <div className="size-10 rounded-full border border-border-dark bg-surface-dark flex items-center justify-center text-text-secondary">
                                                                    <span className="material-symbols-outlined">person</span>
                                                                </div>
                                                                <div>
                                                                    <p className="text-white font-medium">Lila Rossi</p>
                                                                    <p className="text-text-secondary text-xs italic">Marketing</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="p-5">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-500/10 text-slate-400 border border-slate-500/20">
                                                                Staff
                                                            </span>
                                                        </td>
                                                        <td className="p-5 text-text-secondary">l.rossi@financecorp.com</td>
                                                        <td className="p-5">
                                                            <span className="inline-flex items-center gap-1.5 text-warning text-xs font-medium">
                                                                <span className="size-1.5 rounded-full bg-warning"></span>
                                                                Pending
                                                            </span>
                                                        </td>
                                                        <td className="p-5 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button className="p-2 text-text-secondary hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                                </button>
                                                                <button className="p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors">
                                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="p-4 border-t border-border-dark bg-slate-900/30 flex items-center justify-between">
                                            <p className="text-text-secondary text-xs">Showing 4 of 12 team members</p>
                                            <div className="flex gap-2">
                                                <button className="p-1.5 rounded-lg border border-border-dark text-text-secondary hover:text-white hover:bg-surface-dark transition-colors disabled:opacity-50" disabled>
                                                    <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                                                </button>
                                                <button className="p-1.5 rounded-lg border border-border-dark text-text-secondary hover:text-white hover:bg-surface-dark transition-colors">
                                                    <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="p-5 rounded-2xl border border-border-dark bg-surface-dark/50">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                    <span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
                                                </div>
                                                <h4 className="font-bold text-white">Admin</h4>
                                            </div>
                                            <ul className="space-y-2">
                                                <li className="flex items-center gap-2 text-xs text-text-secondary">
                                                    <span className="material-symbols-outlined text-success text-[14px]">check_circle</span>
                                                    Full system access
                                                </li>
                                                <li className="flex items-center gap-2 text-xs text-text-secondary">
                                                    <span className="material-symbols-outlined text-success text-[14px]">check_circle</span>
                                                    Manage billing & team
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="p-5 rounded-2xl border border-border-dark bg-surface-dark/50">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="size-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                                                    <span className="material-symbols-outlined text-[20px]">payments</span>
                                                </div>
                                                <h4 className="font-bold text-white">Finance</h4>
                                            </div>
                                            <ul className="space-y-2">
                                                <li className="flex items-center gap-2 text-xs text-text-secondary">
                                                    <span className="material-symbols-outlined text-success text-[14px]">check_circle</span>
                                                    Edit budgets & reports
                                                </li>
                                                <li className="flex items-center gap-2 text-xs text-text-secondary">
                                                    <span className="material-symbols-outlined text-danger text-[14px]">cancel</span>
                                                    Cannot manage team
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="p-5 rounded-2xl border border-border-dark bg-surface-dark/50">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="size-8 rounded-lg bg-slate-500/10 flex items-center justify-center text-slate-400">
                                                    <span className="material-symbols-outlined text-[20px]">badge</span>
                                                </div>
                                                <h4 className="font-bold text-white">Staff</h4>
                                            </div>
                                            <ul className="space-y-2">
                                                <li className="flex items-center gap-2 text-xs text-text-secondary">
                                                    <span className="material-symbols-outlined text-success text-[14px]">check_circle</span>
                                                    View-only access
                                                </li>
                                                <li className="flex items-center gap-2 text-xs text-text-secondary">
                                                    <span className="material-symbols-outlined text-success text-[14px]">check_circle</span>
                                                    Submit expense requests
                                                </li>
                                            </ul>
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
