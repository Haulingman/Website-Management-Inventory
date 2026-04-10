import { Link, useNavigate } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'
import { useReportSummary } from '../hooks/useReports'

export default function Reports() {
    const navigate = useNavigate()
    const { data: session } = useSession()
    const { data: reportData } = useReportSummary()

    const totalItems = reportData?.totalTransactions || 0;
    const stockValue = reportData?.monthlySpending?.reduce((acc, curr) => acc + Number(curr.total || 0), 0) || 0;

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
                                    <span className="material-symbols-outlined text-[22px]">dashboard</span>
                                    <p className="text-sm font-medium">Dashboard</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/transactions">
                                    <span className="material-symbols-outlined text-[22px]">inventory</span>
                                    <p className="text-sm font-medium">Transactions</p>
                                </Link>
                                {/* removed unwanted link */}
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/transactions/add">
                                    <span className="material-symbols-outlined text-[22px]">add_box</span>
                                    <p className="text-sm font-medium">Add Transaction</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white shadow-md shadow-primary/20 transition-all duration-200" to="/reports">
                                    <span className="material-symbols-outlined text-[22px]">bar_chart</span>
                                    <p className="text-sm font-semibold">Reports</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/settings">
                                    <span className="material-symbols-outlined text-[22px]">settings</span>
                                    <p className="text-sm font-medium">Settings</p>
                                </Link>
                            </nav>
                        </div>
                        <div className="flex flex-col gap-2">
                            <button onClick={handleSignOut} className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-danger hover:bg-danger/10 transition-all duration-200 group">
                                <span className="material-symbols-outlined text-[20px]">logout</span>
                                <span className="text-sm font-medium">Sign Out</span>
                            </button>
                        </div>
                    </div>
                </aside>
                <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-dark relative">
                    <header className="h-18 min-h-[72px] border-b border-border-dark bg-background-dark/95 backdrop-blur-md px-6 flex items-center justify-between z-20 sticky top-0 shadow-sm">
                        <div className="flex items-center gap-6">
                            <Link to="/dashboard" className="p-2 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-colors">
                                <span className="material-symbols-outlined">arrow_back</span>
                            </Link>
                            <h2 className="text-lg font-bold text-white tracking-tight">Laporan Inventaris</h2>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-dark border border-border-dark text-xs font-medium text-white hover:bg-slate-700 transition-colors">
                                    <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
                                    Cetak PDF
                                </button>
                                <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-xs font-medium text-indigo-400 hover:bg-indigo-500/20 transition-colors">
                                    <span className="material-symbols-outlined text-sm">table_view</span>
                                    Excel
                                </button>
                            </div>
                            <div className="h-6 w-px bg-border-dark"></div>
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
                    <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-border-dark scrollbar-track-transparent">
                        <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-surface-dark border border-border-dark rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-text-secondary text-xs font-medium uppercase tracking-wider">Total Barang (SKU)</p>
                                            <h3 className="text-white text-2xl font-bold mt-1">{totalItems}</h3>
                                        </div>
                                        <div className="p-2 bg-success/10 rounded-lg text-success">
                                            <span className="material-symbols-outlined">inventory_2</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2">
                                        <span className="text-success text-xs font-bold">+12%</span>
                                        <span className="text-text-secondary text-[10px]">Pertumbuhan SKU</span>
                                    </div>
                                </div>
                                <div className="bg-surface-dark border border-border-dark rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-text-secondary text-xs font-medium uppercase tracking-wider">Perputaran Stok</p>
                                            <h3 className="text-white text-2xl font-bold mt-1">4.2x</h3>
                                        </div>
                                        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                                            <span className="material-symbols-outlined">sync</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2">
                                        <span className="text-indigo-400 text-xs font-bold">Optimal</span>
                                        <span className="text-text-secondary text-[10px]">Status Efisiensi</span>
                                    </div>
                                </div>
                                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-indigo-400 text-xs font-medium uppercase tracking-wider">Estimasi Nilai Aset</p>
                                            <h3 className="text-white text-2xl font-bold mt-1">{formatCurrency(stockValue)}</h3>
                                        </div>
                                        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                                            <span className="material-symbols-outlined">payments</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2">
                                        <span className="text-indigo-400 text-xs font-bold">Valuasi</span>
                                        <span className="text-text-secondary text-[10px]">Berdasarkan Harga Estimasi</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-surface-dark border border-border-dark rounded-2xl p-6">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h3 className="text-white text-lg font-bold">Distribusi Stok per Status</h3>
                                        <p className="text-text-secondary text-sm">Persentase kondisi barang dalam gudang</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-2">
                                            <div className="size-3 rounded-sm bg-emerald-500"></div>
                                            <span className="text-xs text-text-secondary">Ready</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="size-3 rounded-sm bg-orange-500"></div>
                                            <span className="text-xs text-text-secondary">Critical</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-end justify-between h-64 gap-8 px-4 overflow-x-auto">
                                    {/* Demonstration Bar Chart for Inventory Status */}
                                    <div className="flex-1 flex flex-col items-center gap-3 h-full justify-end min-w-[50px]">
                                        <div className="w-full flex justify-center items-end gap-1 h-[70%] bg-emerald-500/20 rounded-t-lg group relative">
                                            <div className="w-full bg-emerald-500 rounded-t-lg transition-all h-full"></div>
                                        </div>
                                        <span className="text-xs font-medium text-text-secondary">Ready Stock</span>
                                    </div>
                                    <div className="flex-1 flex flex-col items-center gap-3 h-full justify-end min-w-[50px]">
                                        <div className="w-full flex justify-center items-end gap-1 h-[15%] bg-amber-500/20 rounded-t-lg group relative">
                                            <div className="w-full bg-amber-500 rounded-t-lg transition-all h-full"></div>
                                        </div>
                                        <span className="text-xs font-medium text-text-secondary">Low Stock</span>
                                    </div>
                                    <div className="flex-1 flex flex-col items-center gap-3 h-full justify-end min-w-[50px]">
                                        <div className="w-full flex justify-center items-end gap-1 h-[10%] bg-red-500/20 rounded-t-lg group relative">
                                            <div className="w-full bg-red-500 rounded-t-lg transition-all h-full"></div>
                                        </div>
                                        <span className="text-xs font-medium text-text-secondary">Critical</span>
                                    </div>
                                    <div className="flex-1 flex flex-col items-center gap-3 h-full justify-end min-w-[50px]">
                                        <div className="w-full flex justify-center items-end gap-1 h-[5%] bg-slate-500/20 rounded-t-lg group relative">
                                            <div className="w-full bg-slate-500 rounded-t-lg transition-all h-full"></div>
                                        </div>
                                        <span className="text-xs font-medium text-text-secondary">Out of Stock</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden shadow-sm">
                                <div className="p-6 border-b border-border-dark flex justify-between items-center">
                                    <div>
                                        <h3 className="text-white text-lg font-bold">Vendor Paling Aktif</h3>
                                        <p className="text-text-secondary text-sm">Vendor dengan frekuensi pemesanan tertinggi</p>
                                    </div>
                                    <button className="text-primary text-sm font-medium hover:underline">Lihat Analisis Vendor</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-slate-900/50 text-text-secondary text-[10px] uppercase tracking-widest">
                                                <th className="px-6 py-4 font-semibold">Nama Vendor</th>
                                                <th className="px-6 py-4 font-semibold">Frekuensi</th>
                                                <th className="px-6 py-4 font-semibold">Akurasi Pengiriman</th>
                                                <th className="px-6 py-4 font-semibold text-right">Nilai Transaksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm divide-y divide-border-dark/50">
                                            {reportData?.topVendors && reportData.topVendors.length > 0 ? (
                                                reportData.topVendors.map((vendor, index) => (
                                                    <tr key={index} className="hover:bg-white/5 transition-colors">
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-3">
                                                                <div className="size-8 rounded bg-slate-700 flex items-center justify-center text-indigo-400 font-bold">
                                                                    {vendor.vendor?.charAt(0) || 'V'}
                                                                </div>
                                                                <span className="text-white font-medium">{vendor.vendor || 'Unknown Vendor'}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-text-secondary text-xs">{vendor.count} Kali</td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                                                    <div className="h-full bg-emerald-500" style={{ width: '90%' }}></div>
                                                                </div>
                                                                <span className="text-[10px] text-emerald-400 font-bold">90%</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-white font-bold text-right">{formatCurrency(vendor.total)}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={4} className="px-6 py-8 text-center text-text-secondary italic">
                                                        Belum ada data vendor yang tersedia.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="h-6"></div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
