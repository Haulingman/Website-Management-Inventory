import { Link, useNavigate } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'
import { useBudgets } from '../hooks/useBudgets'

export default function BudgetPlanningPage() {
    const navigate = useNavigate()
    const { data: session } = useSession()
    const { data: budgetsData, isLoading, error } = useBudgets()

    const handleSignOut = async () => {
        await signOut()
        navigate('/login')
    }

    const formatCurrency = (amount: number | string) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(Number(amount))
    }

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-hidden">
            <div className="flex h-screen w-full overflow-hidden">
                {/* Sidebar */}
                <aside className="flex w-64 flex-col border-r border-border-dark bg-background-dark h-full flex-shrink-0">
                    <div className="flex h-full flex-col justify-between p-4">
                        <div className="flex flex-col gap-6">
                            {/* Logo */}
                            <div className="flex gap-3 items-center px-2 py-2">
                                <div className="bg-gradient-to-br from-primary to-indigo-600 rounded-xl size-10 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20">
                                    IM
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white font-bold text-sm">Inventory Management</span>
                                    <span className="text-text-secondary text-xs">AI-Powered Dashboard</span>
                                </div>
                            </div>

                            {/* Navigation */}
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
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="#">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">bar_chart</span>
                                    <p className="text-sm font-medium">Reports</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="#">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">settings</span>
                                    <p className="text-sm font-medium">Settings</p>
                                </Link>
                            </nav>
                        </div>

                        {/* Sign Out */}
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

                {/* Main Content */}
                <main className="flex-1 flex flex-col min-w-0 bg-background-dark relative">
                    {/* Header */}
                    <header className="flex items-center justify-between border-b border-border-dark px-6 py-4 bg-background-dark/80 backdrop-blur-md sticky top-0 z-30">
                        <div className="flex items-center gap-4 lg:hidden">
                            <button className="text-white p-1 hover:bg-surface-dark rounded-md transition-colors">
                                <span className="material-symbols-outlined">menu</span>
                            </button>
                        </div>
                        <div className="hidden lg:flex flex-col">
                            <h2 className="text-white text-lg font-bold tracking-tight">Departmental Budget Planning</h2>
                            <p className="text-text-secondary text-xs">Manage allocations and monitor burn rates</p>
                        </div>
                        <div className="flex items-center gap-4 ml-auto">
                            <div className="hidden md:flex items-center bg-surface-dark rounded-lg px-3 py-2 border border-border-dark w-64 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                                <span className="material-symbols-outlined text-text-secondary text-[20px]">search</span>
                                <input className="bg-transparent border-none text-white text-sm ml-2 focus:ring-0 w-full placeholder:text-text-secondary/70 p-0" placeholder="Search departments..." type="text" />
                            </div>
                            <div className="h-6 w-px bg-border-dark mx-1 hidden md:block"></div>
                            <button className="relative p-2 text-text-secondary hover:text-white hover:bg-surface-dark rounded-lg transition-colors">
                                <span className="material-symbols-outlined">notifications</span>
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-background-dark"></span>
                            </button>
                            <div className="flex items-center gap-3 pl-2">
                                <div className="text-right hidden sm:block">
                                    <p className="text-sm font-medium text-white">{session?.user?.name || 'User'}</p>
                                    <p className="text-xs text-text-secondary">{session?.user?.email || 'Admin'}</p>
                                </div>
                                {session?.user?.image ? (
                                    <div className="h-10 w-10 rounded-full bg-cover bg-center border-2 border-border-dark shadow-sm" style={{ backgroundImage: `url(${session.user.image})` }}></div>
                                ) : (
                                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center border-2 border-border-dark shadow-sm text-white font-bold">{session?.user?.name?.charAt(0) || 'U'}</div>
                                )}
                            </div>
                        </div>
                    </header>

                    <div className="flex-1 overflow-y-auto">
                        <div className="container mx-auto max-w-[1200px] p-6 pb-32">
                            {/* Page Title & Badge */}
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 mt-2">
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2 text-text-secondary text-sm mb-1">
                                        <Link to="/dashboard" className="hover:text-white">Home</Link>
                                        <span className="material-symbols-outlined text-[12px]">chevron_right</span>
                                        <span className="text-primary">Budget Planning</span>
                                    </div>
                                    <h2 className="text-white text-3xl md:text-4xl font-black tracking-tight">Alokasi Budget - {new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</h2>
                                    <p className="text-text-secondary text-base max-w-2xl">Monitor real-time spending across all departments. Compare allocated funds against actual utilization.</p>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                                    <span className="material-symbols-outlined text-lg">calendar_month</span>
                                    <span>Fiscal Year {new Date().getFullYear()}</span>
                                </div>
                            </div>

                            {/* Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                <div className="bg-surface-dark border border-border-dark rounded-xl p-6 relative overflow-hidden group hover:border-primary/30 transition-colors shadow-lg">
                                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <span className="material-symbols-outlined text-8xl text-white">account_balance</span>
                                    </div>
                                    <p className="text-text-secondary text-sm font-medium mb-1">Total Allocated</p>
                                    <p className="text-white text-3xl font-bold tracking-tight">{formatCurrency(budgetsData?.summary?.totalAllocated || 0)}</p>
                                    <div className="flex items-center gap-1 mt-2 text-text-secondary text-sm font-medium">
                                        <span className="text-text-secondary font-normal ml-1">Current Fiscal Year</span>
                                    </div>
                                </div>
                                <div className="bg-surface-dark border border-border-dark rounded-xl p-6 relative overflow-hidden group hover:border-primary/30 transition-colors shadow-lg">
                                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <span className="material-symbols-outlined text-8xl text-white">payments</span>
                                    </div>
                                    <p className="text-text-secondary text-sm font-medium mb-1">Total Spent</p>
                                    <p className="text-white text-3xl font-bold tracking-tight">{formatCurrency(budgetsData?.summary?.totalSpent || 0)}</p>
                                </div>
                                <div className="bg-surface-dark border border-border-dark rounded-xl p-6 relative overflow-hidden group hover:border-primary/30 transition-colors shadow-lg">
                                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <span className="material-symbols-outlined text-8xl text-white">savings</span>
                                    </div>
                                    <p className="text-text-secondary text-sm font-medium mb-1">Remaining Budget</p>
                                    <p className="text-white text-3xl font-bold tracking-tight">{formatCurrency(budgetsData?.summary?.remaining || 0)}</p>
                                    <div className="flex items-center gap-1 mt-2 text-text-secondary text-sm font-medium">
                                        <span className="text-text-secondary font-normal ml-1">Available to spend</span>
                                    </div>
                                </div>
                            </div>

                            {/* Department Breakdown Table */}
                            <div className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden mb-8 shadow-xl shadow-black/20">
                                <div className="px-6 py-4 border-b border-border-dark flex items-center justify-between">
                                    <h3 className="text-white font-semibold">Department Breakdown</h3>
                                    <button className="text-primary text-sm font-medium hover:text-primary/80 transition-colors">View Details</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-[#1e1f3d]/50 border-b border-border-dark">
                                                <th className="px-6 py-4 text-xs uppercase tracking-wider text-text-secondary font-semibold">Department</th>
                                                <th className="px-6 py-4 text-xs uppercase tracking-wider text-text-secondary font-semibold">Allocated</th>
                                                <th className="px-6 py-4 text-xs uppercase tracking-wider text-text-secondary font-semibold">Spent</th>
                                                <th className="px-6 py-4 text-xs uppercase tracking-wider text-text-secondary font-semibold">Remaining</th>
                                                <th className="px-6 py-4 text-xs uppercase tracking-wider text-text-secondary font-semibold w-1/4">Usage</th>
                                                <th className="px-6 py-4 text-xs uppercase tracking-wider text-text-secondary font-semibold text-center">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border-dark">
                                            {isLoading ? (
                                                <tr>
                                                    <td colSpan={6} className="px-6 py-8 text-center text-text-secondary">
                                                        <div className="flex justify-center mb-2">
                                                            <div className="size-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                                        </div>
                                                        Loading budgets...
                                                    </td>
                                                </tr>
                                            ) : error ? (
                                                <tr>
                                                    <td colSpan={6} className="px-6 py-8 text-center text-danger">
                                                        Failed to load budgets
                                                    </td>
                                                </tr>
                                            ) : budgetsData?.data.length === 0 ? (
                                                <tr>
                                                    <td colSpan={6} className="px-6 py-8 text-center text-text-secondary">
                                                        No budgets found
                                                    </td>
                                                </tr>
                                            ) : (
                                                budgetsData?.data.map((budget) => {
                                                    const allocated = Number(budget.amount);
                                                    const spent = Number(budget.spent);
                                                    const remaining = allocated - spent;
                                                    const usageRatio = allocated > 0 ? (spent / allocated) * 100 : 0;

                                                    let statusText = 'On Track';
                                                    let statusColor = 'text-emerald-400';
                                                    let statusBg = 'bg-emerald-500/10 border-emerald-500/20';
                                                    let barColor = 'bg-emerald-500';

                                                    if (usageRatio > 100) {
                                                        statusText = 'Over Budget';
                                                        statusColor = 'text-red-400';
                                                        statusBg = 'bg-red-500/10 border-red-500/20';
                                                        barColor = 'bg-red-500';
                                                    } else if (usageRatio > 85) {
                                                        statusText = 'Warning';
                                                        statusColor = 'text-amber-400';
                                                        statusBg = 'bg-amber-500/10 border-amber-500/20';
                                                        barColor = 'bg-amber-500';
                                                    }

                                                    return (
                                                        <tr key={budget.id} className="hover:bg-white/5 transition-colors group">
                                                            <td className="px-6 py-4">
                                                                <div className="flex items-center gap-3">
                                                                    <div
                                                                        className="p-2 rounded-lg transition-colors group-hover:scale-110 duration-200"
                                                                        style={{
                                                                            backgroundColor: budget.categoryColor ? `${budget.categoryColor}20` : '#4f46e520',
                                                                            color: budget.categoryColor || '#4f46e5'
                                                                        }}
                                                                    >
                                                                        <span className="material-symbols-outlined">account_balance</span>
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-white font-medium">{budget.name}</p>
                                                                        <p className="text-text-secondary text-xs">{budget.department || budget.categoryName || 'General'}</p>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 text-text-secondary font-medium">{formatCurrency(allocated)}</td>
                                                            <td className="px-6 py-4 text-white font-medium">{formatCurrency(spent)}</td>
                                                            <td className={`px-6 py-4 font-medium ${remaining < 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                                                                {remaining < 0 ? '-' : ''}{formatCurrency(Math.abs(remaining))}
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="flex-1 h-2 bg-background-dark rounded-full overflow-hidden border border-border-dark">
                                                                        <div className={`h-full ${barColor} rounded-full`} style={{ width: `${Math.min(usageRatio, 100)}%` }}></div>
                                                                    </div>
                                                                    <span className={`${statusColor} text-xs font-bold w-12 text-right`}>{usageRatio.toFixed(1)}%</span>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 text-center">
                                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusBg} ${statusColor}`}>
                                                                    {statusText}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    )
                                                })
                                            )
                                        }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Floating Bar */}
                    <div className="fixed bottom-0 left-0 lg:left-64 right-0 p-4 bg-[#111122]/90 backdrop-blur-md border-t border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4 z-40">
                        <div className="text-text-secondary text-sm hidden sm:flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            Last synchronized: Just now
                        </div>
                        <div className="flex w-full sm:w-auto items-center gap-3">
                            <button className="flex-1 sm:flex-none h-10 px-4 rounded-lg border border-border-dark bg-surface-dark text-white text-sm font-medium hover:bg-white/5 hover:border-primary/50 transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
                                Tambah Department
                            </button>
                            <button className="flex-1 sm:flex-none h-10 px-4 rounded-lg border border-border-dark bg-surface-dark text-white text-sm font-medium hover:bg-white/5 hover:border-primary/50 transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>compare_arrows</span>
                                Bandingkan Bulan
                            </button>
                            <button className="flex-1 sm:flex-none h-10 px-6 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 transform active:scale-95">
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>download</span>
                                Export Report
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
