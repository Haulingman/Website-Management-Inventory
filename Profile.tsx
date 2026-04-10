import { useNavigate, Link } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'

export default function Profile() {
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
                                        <h3 className="text-2xl font-bold text-white">User Profile</h3>
                                        <p className="text-text-secondary text-sm mt-1">Update your personal information and profile picture.</p>
                                    </div>
                                    <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden shadow-sm">
                                        <div className="p-8 border-b border-border-dark/50 bg-slate-900/30">
                                            <div className="flex flex-col md:flex-row items-center gap-8">
                                                <div className="size-24 rounded-full border-4 border-background-dark bg-background-dark relative z-10 mx-auto -mt-12 group">
                                                    {session?.user?.image ? (
                                                        <img alt="Profile" className="size-full rounded-full object-cover" src={session.user.image} />
                                                    ) : (
                                                        <div className="size-full rounded-full bg-primary flex items-center justify-center text-white font-bold text-3xl">
                                                            {session?.user?.name?.charAt(0) || 'U'}
                                                        </div>
                                                    )}
                                                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                                        <span className="material-symbols-outlined text-white">photo_camera</span>
                                                    </div>
                                                </div>
                                                <div className="mt-4 flex flex-col items-center md:items-start text-center md:text-left">
                                                    <h4 className="text-xl font-bold text-white">{session?.user?.name || 'User Name'}</h4>
                                                    <p className="text-sm text-text-secondary mt-1 max-w-xs leading-relaxed">{session?.user?.email || 'Admin'} - JPG, GIF or PNG. Max size of 800K.</p>
                                                    <div className="flex gap-3 mt-4">
                                                        <button className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">Upload New</button>
                                                        <button className="bg-surface-dark hover:bg-slate-800 text-text-secondary hover:text-danger text-xs font-bold px-4 py-2 rounded-lg border border-border-dark transition-all">Remove</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-8">
                                        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                            <div className="space-y-2">
                                                <label className="block text-sm font-semibold text-white px-0.5" htmlFor="full-name">Full Name</label>
                                                <input className="w-full bg-slate-900/50 border border-border-dark rounded-xl px-4 py-3 text-sm text-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" id="full-name" placeholder="Alex Morgan" type="text" defaultValue={session?.user?.name || "Alex Morgan"} />
                                            </div>
                                            <div className="space-y-5">
                                                <div>
                                                    <label className="block text-xs font-medium text-text-secondary mb-1.5" htmlFor="email">Email Address</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <span className="material-symbols-outlined text-text-secondary text-[18px]">mail</span>
                                                        </div>
                                                        <input className="w-full bg-surface-dark border border-border-dark rounded-xl py-2 pl-9 pr-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all disabled:opacity-50" defaultValue={session?.user?.email || ""} disabled id="email" type="email" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-medium text-text-secondary mb-1.5" htmlFor="phone">Phone Number</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <span className="material-symbols-outlined text-text-secondary text-[18px]">call</span>
                                                        </div>
                                                        <input className="w-full bg-background-dark border border-border-dark rounded-xl py-2 pl-9 pr-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" defaultValue="+62 812 3456 7890" id="phone" type="tel" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-medium text-text-secondary mb-1.5" htmlFor="department">Department</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <span className="material-symbols-outlined text-text-secondary text-[18px]">domain</span>
                                                        </div>
                                                        <select className="w-full bg-background-dark border border-border-dark rounded-xl py-2 pl-9 pr-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none" id="department">
                                                            <option>Finance</option>
                                                            <option>Operations</option>
                                                            <option>IT & Software</option>
                                                            <option>Marketing</option>
                                                        </select>
                                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                                            <span className="material-symbols-outlined text-text-secondary text-[18px]">expand_more</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="md:col-span-2 pt-4 flex items-center justify-between border-t border-border-dark/50 mt-4">
                                                <div className="hidden md:flex items-center gap-2 text-text-secondary text-xs">
                                                    <span className="material-symbols-outlined text-[18px]">info</span>
                                                    Last updated: 2 days ago
                                                </div>
                                                <div className="flex gap-3 w-full md:w-auto">
                                                    <button className="flex-1 md:flex-none bg-surface-dark hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded-xl border border-border-dark transition-all text-sm" type="button">Cancel</button>
                                                    <button className="flex-1 md:flex-none bg-primary hover:bg-primary-hover text-white font-bold px-8 py-2.5 rounded-xl shadow-lg shadow-primary/20 transition-all text-sm" type="submit">Save Changes</button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                                <div className="p-6 rounded-2xl border border-border-dark bg-surface-dark/50 flex flex-col sm:flex-row items-center justify-between gap-6">
                                    <div className="flex items-start gap-4">
                                        <div className="size-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 flex-shrink-0">
                                            <span className="material-symbols-outlined text-[28px]">verified_user</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-base">Account Security</h4>
                                            <p className="text-text-secondary text-sm leading-relaxed mt-1">Manage your two-factor authentication and login history in the security tab.</p>
                                        </div>
                                    </div>
                                    <button className="whitespace-nowrap bg-surface-dark hover:bg-slate-800 text-white font-semibold px-5 py-2.5 rounded-xl border border-border-dark transition-all text-sm">
                                        Manage Security
                                    </button>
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
