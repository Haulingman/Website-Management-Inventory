import { useNavigate, Link, useLocation } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'
import { useCategories } from '../hooks/useCategories'

export default function Categories() {
    const navigate = useNavigate()
    const location = useLocation()
    const { data: session } = useSession()
    const { data: categories, isLoading, error } = useCategories()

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
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-white">Budget Categories</h3>
                                            <p className="text-text-secondary text-sm mt-1">Configure expense categories with custom icons and color-coding.</p>
                                        </div>
                                        <div className="flex items-center gap-3 w-full md:w-auto">
                                            <div className="relative flex-1 md:w-64">
                                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-[20px]">search</span>
                                                <input className="w-full bg-surface-dark border border-border-dark rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:ring-primary focus:border-primary transition-all" placeholder="Search categories..." type="text" />
                                            </div>
                                            <button className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-primary/20 whitespace-nowrap">
                                                <span className="material-symbols-outlined text-[20px]">add</span>
                                                Add New Category
                                            </button>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                        {isLoading ? (
                                            <div className="col-span-full py-12 flex flex-col items-center justify-center text-text-secondary">
                                                <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                                                <p>Loading categories...</p>
                                            </div>
                                        ) : error ? (
                                            <div className="col-span-full py-12 text-center text-danger">
                                                Failed to load categories
                                            </div>
                                        ) : categories?.length === 0 ? (
                                            <div className="col-span-full py-12 text-center text-text-secondary">
                                                No categories found. Create one to get started.
                                            </div>
                                        ) : (
                                            categories?.map((cat) => (
                                                <div key={cat.id} className="bg-surface-dark border border-border-dark rounded-2xl p-5 hover:border-primary/50 transition-all group flex flex-col h-full">
                                                    <div className="flex justify-between items-start mb-4">
                                                        <div className="flex items-center gap-4">
                                                            <div
                                                                className="size-12 rounded-xl flex items-center justify-center"
                                                                style={{ backgroundColor: `${cat.color}15`, color: cat.color }}
                                                            >
                                                                <span className="material-symbols-outlined text-[28px]">{cat.icon || 'category'}</span>
                                                            </div>
                                                            <div>
                                                                <h4 className="font-bold text-white capitalize">{cat.name}</h4>
                                                                <p className="text-xs text-text-secondary">{cat.type === 'expense' ? 'Expense' : 'Income'} Category</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-1">
                                                            <button className="p-2 text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                                                                <span className="material-symbols-outlined text-[18px]">edit</span>
                                                            </button>
                                                            <button className="p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors">
                                                                <span className="material-symbols-outlined text-[18px]">delete</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center justify-between mt-auto">
                                                        <div className="flex items-center gap-2">
                                                            <div className="size-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                                                            <span className="text-xs text-text-secondary font-medium">{cat.color}</span>
                                                        </div>
                                                        {cat.budgetLimit && (
                                                            <span className="text-xs font-semibold px-2 py-1 rounded bg-white/5 text-text-secondary border border-border-dark">Limit: {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(cat.budgetLimit))}</span>
                                                        )}
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                        <div className="bg-surface-dark/50 border border-border-dark rounded-2xl p-6">
                                            <h4 className="text-white font-bold mb-4">Usage Distribution</h4>
                                            <div className="space-y-4">
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1.5">
                                                        <span className="text-text-secondary">IT & Software</span>
                                                        <span className="text-white font-medium">42%</span>
                                                    </div>
                                                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                                                        <div className="bg-blue-500 h-full w-[42%]"></div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1.5">
                                                        <span className="text-text-secondary">Operations</span>
                                                        <span className="text-white font-medium">28%</span>
                                                    </div>
                                                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                                                        <div className="bg-emerald-500 h-full w-[28%]"></div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1.5">
                                                        <span className="text-text-secondary">Marketing</span>
                                                        <span className="text-white font-medium">15%</span>
                                                    </div>
                                                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                                                        <div className="bg-indigo-500 h-full w-[15%]"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-surface-dark/50 border border-border-dark rounded-2xl p-6">
                                            <h4 className="text-white font-bold mb-4">Quick Tips</h4>
                                            <ul className="space-y-3">
                                                <li className="flex gap-3 text-sm text-text-secondary">
                                                    <span className="material-symbols-outlined text-[16px] text-primary">lightbulb</span>
                                                    <span>Use descriptive names for better organization</span>
                                                </li>
                                                <li className="flex gap-3 text-sm text-text-secondary">
                                                    <span className="material-symbols-outlined text-[16px] text-primary">lightbulb</span>
                                                    <span>Set budget limits to track spending effectively</span>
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