import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'
import { useDashboardSummary } from '../hooks/useDashboard'
import { ApiError } from '../lib/api-client'

export default function Dashboard() {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState<'day' | 'month' | 'year'>('month')
    const [showSearch, setShowSearch] = useState(true)
    const { data: session, isPending: isSessionLoading } = useSession()
    const { data: summary, isLoading, error } = useDashboardSummary(activeTab, !!session)

    useEffect(() => {
        if (!isSessionLoading && !session) {
            navigate('/login')
        }
    }, [session, isSessionLoading, navigate])

    const handleSignOut = async () => {
        await signOut()
        navigate('/login')
    }

    // Dynamic Chart Logic
    const generateChartData = () => {
        if (!summary?.demandTrend || summary.demandTrend.length === 0) return { path: '', points: [], labels: [] }

        const maxVal = Math.max(...summary.demandTrend.map(d => Number(d.value)), 1)
        const points = summary.demandTrend.map((d, i) => {
            const x = (i / (summary.demandTrend.length - 1)) * 100
            const y = 100 - (Number(d.value) / maxVal) * 80 - 10 // 10% padding
            return { x, y }
        })

        if (points.length === 0) return { path: '', points: [], labels: [] }

        let path = `M${points[0].x},${points[0].y}`
        for (let i = 1; i < points.length; i++) {
            path += ` L${points[i].x},${points[i].y}`
        }

        const areaPath = `${path} V100 H0 Z`

        return {
            path,
            areaPath,
            labels: summary.demandTrend.map(d => d.label)
        }
    }

    const chartData = generateChartData()

    // Status Percentages
    const totalStats = (summary?.stockStats.safe || 0) + (summary?.stockStats.warning || 0) + (summary?.stockStats.critical || 0) + (summary?.stockStats.other || 0)
    const getPercent = (val: number) => totalStats > 0 ? Math.round((val / totalStats) * 100) : 0
    const readyPercent = getPercent(summary?.stockStats.safe || 0)
    const lowPercent = getPercent(summary?.stockStats.warning || 0)
    const criticalPercent = getPercent(summary?.stockStats.critical || 0)
    const otherPercent = getPercent(summary?.stockStats.other || 0)

    if (isSessionLoading || (session && isLoading)) {
        return (
            <div className="bg-background-dark min-h-screen flex items-center justify-center">
                <div className="size-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    if (error) {
        const isUnauthorized = error instanceof ApiError && error.status === 401

        return (
            <div className="bg-background-dark min-h-screen flex items-center justify-center p-6 text-center">
                <div className="text-danger flex flex-col items-center gap-2 bg-danger/10 px-6 py-4 rounded-xl border border-danger/20">
                    <span className="material-symbols-outlined text-3xl">error</span>
                    <p>{isUnauthorized ? 'Session expired. Please login again.' : 'Failed to load dashboard data. Please try again later.'}</p>
                    {isUnauthorized && (
                        <button
                            onClick={() => navigate('/login')}
                            className="mt-2 px-4 py-2 bg-danger text-white rounded-lg text-sm font-medium hover:bg-danger/80 transition-colors"
                        >
                            Go to Login
                        </button>
                    )}
                </div>
            </div>
        )
    }

    const getStatusDisplay = (status: string) => {
        const statusMap: Record<string, { color: string, icon: string, label: string }> = {
            'STOP / NON-AKTIF': { color: 'text-red-500', icon: 'block', label: 'STOP' },
            'URGENT / HARUS SEGERA DI ORDER': { color: 'text-red-400', icon: 'priority_high', label: 'URGENT' },
            'STOK KRITIS / PRIORITAS TINGGI': { color: 'text-orange-500', icon: 'warning', label: 'KRITIS' },
            'DALAM PROSES PEMESANAN (PO)': { color: 'text-blue-400', icon: 'shopping_cart', label: 'PO' },
            'DALAM PENGIRIMAN (IN TRANSIT)': { color: 'text-indigo-400', icon: 'local_shipping', label: 'TRANSIT' },
            'PROSES PENERIMAAN / QC': { color: 'text-purple-400', icon: 'fact_check', label: 'QC' },
            'AVAILABLE / READY STOCK': { color: 'text-emerald-400', icon: 'check_circle', label: 'READY' },
            'STOK AMAN (SAFE)': { color: 'text-green-400', icon: 'shield', label: 'SAFE' },
            'WARNING: LOW STOCK': { color: 'text-amber-400', icon: 'error', label: 'LOW' },
            'OUT OF STOCK / KOSONG': { color: 'text-slate-400', icon: 'inventory_2', label: 'KOSONG' },
            'DEAD STOCK / BARANG MATI': { color: 'text-slate-600', icon: 'dangerous', label: 'DEAD' },
        }

        const config = statusMap[status] || { color: 'text-slate-400', icon: 'help', label: status }

        return (
            <div className={`flex items-center gap-1.5 ${config.color}`}>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{config.icon}</span>
                <span className="text-xs font-bold whitespace-nowrap">{config.label}</span>
            </div>
        )
    }

    const formatDateTime = (dateString?: string | Date | null) => {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return new Intl.DateTimeFormat('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }).format(date);
        } catch {
            return '-';
        }
    }

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-hidden">
            <div className="flex h-screen w-full overflow-hidden">
                {/* Sidebar ... (remains mostly same, just updating content) */}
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
                                </div>
                            </div>

                            {/* Navigation */}
                            <nav className="flex flex-col gap-1.5">
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white shadow-md shadow-primary/20 group transition-all duration-200" to="/dashboard">
                                    <span className="material-symbols-outlined text-[22px]">dashboard</span>
                                    <p className="text-sm font-semibold">Dashboard</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/transactions">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">inventory</span>
                                    <p className="text-sm font-medium">Transactions</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/transactions/add">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">add_box</span>
                                    <p className="text-sm font-medium">Add Transaction</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/reports">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">bar_chart</span>
                                    <p className="text-sm font-medium">Reports</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/settings">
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
                <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-dark relative">
                    {/* Header */}
                    <header className="h-18 min-h-[72px] border-b border-border-dark bg-background-dark/95 backdrop-blur-md px-6 flex items-center justify-between z-20 sticky top-0 shadow-sm">
                        <div className="flex items-center gap-4">
                            <button className="md:hidden text-text-secondary hover:text-white">
                                <span className="material-symbols-outlined">menu</span>
                            </button>
                            <h2 className="text-lg font-bold text-white tracking-tight hidden sm:block">Inventory Overview</h2>
                        </div>
                        <div className="flex items-center gap-4 justify-end flex-1">
                            {/* Search Toggle Button */}
                            <button
                                onClick={() => setShowSearch(!showSearch)}
                                className="hidden md:flex text-text-secondary hover:text-primary transition-colors p-2 rounded-lg hover:bg-white/5"
                                title={showSearch ? 'Sembunyikan Search' : 'Tampilkan Search'}
                            >
                                <span className="material-symbols-outlined">
                                    {showSearch ? 'search' : 'search_off'}
                                </span>
                            </button>

                            {/* Search */}
                            {showSearch && (
                                <div className="relative max-w-sm w-full hidden md:block group">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors text-[20px]">search</span>
                                    <input
                                        className="w-full bg-surface-dark border border-border-dark rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-text-secondary transition-all"
                                        placeholder="Cari barang, vendor, atau status..."
                                        type="text"
                                    />
                                </div>
                            )}

                            {/* Divider */}
                            <div className="h-6 w-px bg-border-dark hidden sm:block"></div>

                            {/* Profile */}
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
                                        <div
                                            className="bg-center bg-no-repeat bg-cover rounded-full size-9 ring-2 ring-border-dark"
                                            style={{ backgroundImage: `url(${session.user.image})` }}
                                        ></div>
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

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-border-dark scrollbar-track-transparent">
                        <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
                            {/* Time Period Filter */}
                            <div className="flex justify-between items-center">
                                <div className="flex bg-surface-dark rounded-lg p-1 border border-border-dark">
                                    <button
                                        onClick={() => setActiveTab('day')}
                                        className={`px-4 py-1.5 text-xs font-medium rounded transition-colors ${activeTab === 'day' ? 'bg-primary text-white shadow-sm' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                                    >
                                        Day
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('month')}
                                        className={`px-4 py-1.5 text-xs font-medium rounded transition-colors ${activeTab === 'month' ? 'bg-primary text-white shadow-sm' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                                    >
                                        Month
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('year')}
                                        className={`px-4 py-1.5 text-xs font-medium rounded transition-colors ${activeTab === 'year' ? 'bg-primary text-white shadow-sm' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                                    >
                                        Year
                                    </button>
                                </div>
                                <div className="text-xs text-text-secondary">Last updated: Just now</div>
                            </div>

                            {/* Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Total SKU Card */}
                                <div className="flex flex-col justify-between rounded-2xl p-6 border border-border-dark bg-surface-dark shadow-sm hover:border-primary/50 transition-colors group relative overflow-hidden">
                                    <div className="absolute right-6 top-6 p-2.5 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                                        <span className="material-symbols-outlined text-primary">inventory_2</span>
                                    </div>
                                    <div>
                                        <p className="text-text-secondary text-sm font-medium">Total Items (SKU)</p>
                                        <p className="text-white text-2xl lg:text-3xl font-bold tracking-tight mt-2">{summary?.totalTransactions || 0}</p>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-border-dark/50 flex items-center justify-between">
                                        <p className="text-text-secondary text-xs">Aktif dalam Sistem</p>
                                    </div>
                                </div>

                                {/* Stock Critical Card */}
                                <div className="flex flex-col justify-between rounded-2xl p-6 border border-border-dark bg-surface-dark shadow-sm hover:border-primary/50 transition-colors group relative overflow-hidden">
                                    <div className="absolute right-6 top-6 p-2.5 bg-danger/10 rounded-xl group-hover:bg-danger/20 transition-colors">
                                        <span className="material-symbols-outlined text-danger">warning</span>
                                    </div>
                                    <div>
                                        <p className="text-text-secondary text-sm font-medium">Stok Kritis</p>
                                        <p className="text-white text-2xl lg:text-3xl font-bold tracking-tight mt-2">
                                             {summary?.stockStats.critical || 0}
                                         </p>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-border-dark/50 flex items-center gap-2">
                                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-bold text-danger bg-danger/10">
                                            <span className="material-symbols-outlined text-[14px]">priority_high</span>
                                            Segera Order
                                        </div>
                                        <p className="text-text-secondary text-xs">Perlu perhatian khusus</p>
                                    </div>
                                </div>

                                {/* Ready Stock Card */}
                                <div className="flex flex-col justify-between rounded-2xl p-6 border border-border-dark bg-surface-dark shadow-sm hover:border-primary/50 transition-colors group relative overflow-hidden">
                                    <div className="absolute right-6 top-6 p-2.5 bg-success/10 rounded-xl group-hover:bg-success/20 transition-colors">
                                        <span className="material-symbols-outlined text-success">check_circle</span>
                                    </div>
                                    <div>
                                        <p className="text-text-secondary text-sm font-medium">Ready Stock (Safe)</p>
                                        <p className="text-white text-2xl lg:text-3xl font-bold tracking-tight mt-2">
                                            {summary?.stockStats.safe || 0}
                                        </p>
                                    </div>
                                    <div className="mt-4 flex flex-col gap-2">
                                        <div className="flex justify-between text-xs">
                                            <span className="text-text-secondary">Health Index</span>
                                            <span className="text-white font-bold">{readyPercent}%</span>
                                        </div>
                                        <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                                            <div className="h-2 rounded-full bg-gradient-to-r from-success to-emerald-400" style={{ width: `${readyPercent}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Charts Section */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Demand Trend Chart */}
                                <div className="lg:col-span-2 rounded-2xl border border-border-dark bg-surface-dark p-6 shadow-sm">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-white text-lg font-bold">In-Flow Demand Trend</h3>
                                        <div className="text-xs text-text-secondary bg-white/5 px-2 py-1 rounded">Total units purchased per period</div>
                                    </div>
                                    <div className="relative h-[280px] w-full mt-4">
                                        {/* Y-axis labels simplified */}
                                        <div className="absolute inset-0 flex flex-col justify-between text-[10px] text-text-secondary/30 font-mono">
                                            <div className="border-b border-border-dark/30 w-full h-0"></div>
                                            <div className="border-b border-border-dark/30 w-full h-0"></div>
                                            <div className="border-b border-border-dark/30 w-full h-0"></div>
                                            <div className="border-b border-border-dark/30 w-full h-0"></div>
                                            <div className="border-b border-border-dark/30 w-full h-0"></div>
                                        </div>
                                        {/* X-axis labels dynamic */}
                                        <div className="absolute bottom-[-28px] w-full flex justify-between text-[10px] text-text-secondary px-1 font-medium italic">
                                            {chartData.labels.map((l, i) => (
                                                <span key={i}>{l}</span>
                                            ))}
                                        </div>
                                        {/* Chart SVG */}
                                        <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                                            <defs>
                                                <linearGradient id="gradientLine" x1="0" x2="0" y1="0" y2="1">
                                                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4"></stop>
                                                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0"></stop>
                                                </linearGradient>
                                            </defs>
                                            {chartData.path && (
                                                <>
                                                    <path d={chartData.areaPath} fill="url(#gradientLine)"></path>
                                                    <path d={chartData.path} fill="none" stroke="#6366f1" strokeLinecap="round" strokeWidth="2.5" vectorEffect="non-scaling-stroke"></path>
                                                </>
                                            )}
                                        </svg>
                                    </div>
                                </div>

                                {/* Stock Status Breakdown */}
                                <div className="rounded-2xl border border-border-dark bg-surface-dark p-6 flex flex-col shadow-sm">
                                    <h3 className="text-white text-lg font-bold mb-4">Stock Overview</h3>
                                    {totalStats > 0 ? (
                                        <div className="flex-1 flex flex-col items-center justify-center gap-6">
                                            {/* Dynamic Donut for UI demonstration */}
                                            <div className="relative size-52 rounded-full shadow-xl shadow-black/20"
                                                style={{ background: `conic-gradient(#10b981 0% ${readyPercent}%, #f59e0b ${readyPercent}% ${readyPercent + lowPercent}%, #ef4444 ${readyPercent + lowPercent}% ${readyPercent + lowPercent + criticalPercent}%, #64748b ${readyPercent + lowPercent + criticalPercent}% 100%)` }}>
                                                <div className="absolute inset-4 bg-surface-dark rounded-full flex flex-col items-center justify-center z-10 text-center px-2">
                                                    <span className="text-xl font-bold text-white tracking-tight">{summary?.totalStock || 0}</span>
                                                    <span className="text-xs text-text-secondary uppercase tracking-wide mt-1">Total Stock</span>
                                                </div>
                                            </div>

                                            {/* Legend */}
                                            <div className="grid grid-cols-2 gap-x-4 gap-y-4 w-full mt-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="size-2.5 rounded-full bg-emerald-500"></div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-text-secondary uppercase">Ready</span>
                                                        <span className="text-xs font-bold text-white">{readyPercent}% ({summary?.stockStats.safe})</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="size-2.5 rounded-full bg-amber-500"></div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-text-secondary uppercase">Warning/QC</span>
                                                        <span className="text-xs font-bold text-white">{lowPercent}% ({summary?.stockStats.warning})</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="size-2.5 rounded-full bg-red-500"></div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-text-secondary uppercase">Critical</span>
                                                        <span className="text-xs font-bold text-white">{criticalPercent}% ({summary?.stockStats.critical})</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="size-2.5 rounded-full bg-slate-500"></div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-text-secondary uppercase">Other</span>
                                                        <span className="text-xs font-bold text-white">{otherPercent}% ({summary?.stockStats.other || 0})</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex-1 flex items-center justify-center text-text-secondary text-sm italic">
                                            No stock items found
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Recent Inventory Activity */}
                            <div className="rounded-2xl border border-border-dark bg-surface-dark overflow-hidden flex flex-col shadow-sm">
                                <div className="p-6 border-b border-border-dark flex justify-between items-center bg-slate-800/50">
                                    <h3 className="text-white text-lg font-bold">Aktivitas Inventaris Terbaru</h3>
                                    <Link className="text-primary text-sm font-medium hover:text-indigo-400 hover:underline flex items-center gap-1" to="/transactions">
                                        Lihat Semua <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                                    </Link>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-slate-800/50 border-b border-border-dark whitespace-nowrap">
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Code Barang</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Nama Barang</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Tanggal</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Vendor</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider text-right">Stock</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Harga</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider min-w-[200px]">Keterangan</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider min-w-[150px]">Nomor Rak</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider min-w-[150px]">Kategori</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider min-w-[150px]">Type</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider min-w-[120px]">Unit</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider text-right min-w-[150px]">Saldo Awal</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider text-right min-w-[150px]">Saldo Ahkir</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider text-right min-w-[150px]">Physical Stock</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider text-right min-w-[150px]">Diffrence</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider min-w-[200px]">Remark</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider min-w-[220px]">Tada Tangan Petugas Opname</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border-dark/50">
                                            {summary?.recentTransactions && summary.recentTransactions.length > 0 ? (
                                                summary.recentTransactions.map((tx) => (
                                                    <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                                                        <td className="px-6 py-4 text-sm font-bold text-primary">{tx.itemNo || '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white font-medium">{tx.itemName || tx.description || '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-text-secondary whitespace-nowrap">{formatDateTime(tx.date)}</td>
                                                        <td className="px-6 py-4 text-sm text-text-secondary">{tx.vendor || '-'}</td>
                                                        <td className="px-6 py-4 text-sm font-bold text-white text-right">{tx.stockQuantity}</td>
                                                        <td className="px-6 py-4 text-sm font-bold text-white whitespace-nowrap">
                                                            {tx.amount && parseFloat(tx.amount) > 0 ? `Rp ${parseFloat(tx.amount).toLocaleString()}` : '-'}
                                                        </td>
                                                        <td className="px-6 py-4 text-sm text-text-secondary max-w-[200px] truncate" title={tx.description}>{tx.description || '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white min-w-[150px] align-middle">{(tx as any).nomorRak || '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white min-w-[150px] align-middle">{(tx as any).kategori || '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white min-w-[150px] align-middle">{(tx as any).type || '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white min-w-[120px] align-middle">{(tx as any).unit || '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white text-right min-w-[150px] align-middle">{(tx as any).saldoAwal ? Number((tx as any).saldoAwal).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white text-right min-w-[150px] align-middle">{(tx as any).saldoAkhir ? Number((tx as any).saldoAkhir).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white text-right min-w-[150px] align-middle">{(tx as any).physicalStock ? Number((tx as any).physicalStock).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white text-right min-w-[150px] align-middle">{(tx as any).difference ? Number((tx as any).difference).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white min-w-[200px] align-middle">{(tx as any).remark || '-'}</td>
                                                        <td className="px-6 py-4 text-sm text-white min-w-[220px] align-middle">{(tx as any).tandaTangan || '-'}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            {getStatusDisplay(tx.status)}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={20} className="px-6 py-8 text-center text-text-secondary">
                                                        Belum ada aktivitas inventaris
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Bottom Spacing */}
                            <div className="h-6"></div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
