import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSession } from '../lib/auth-client'
import { useTransactions, useDeleteTransaction, useCreateTransaction } from '../hooks/useTransactions'
import type { InventoryStatus } from '../services/transaction.service'

export default function Transactions() {
    const [currentPage, setCurrentPage] = useState(1)
    const [searchQuery, setSearchQuery] = useState('')
    const [filterType, setFilterType] = useState('kategori') // State untuk tipe filter (kategori, code, nama, vendor)
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()
    const { data: session } = useSession()
    const [formData, setFormData] = useState({
        itemNo: '',
        itemName: '',
        date: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16),
        department: '',
        stockQuantity: '0',
        description: '',
        vendor: '',
        amount: '0',
        status: 'AVAILABLE / READY STOCK' as InventoryStatus,
        nomorRak: '',
        kategori: '',
        type: '',
        unit: '',
        saldoAwal: '',
        saldoAkhir: '',
        physicalStock: '',
        difference: '',
        remark: '',
        tandaTangan: ''
    })
    const limit = 10

    // Reset ke halaman 1 setiap kali search berubah
    useEffect(() => {
        setCurrentPage(1)
    }, [searchQuery])

    // Close modal on ESC
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isAddModalOpen) {
                setIsAddModalOpen(false)
            }
        }
        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [isAddModalOpen])

    const { data, isLoading, error, refetch } = useTransactions({
        page: currentPage,
        limit,
        search: searchQuery
    })

    // Tentukan placeholder berdasarkan filter type
    const getSearchPlaceholder = () => {
        switch (filterType) {
            case 'code':
                return 'Cari Code Barang...'
            case 'nama':
                return 'Cari Nama Barang...'
            case 'vendor':
                return 'Cari Vendor...'
            case 'kategori':
            default:
                return 'Cari berdasarkan kategori, vendor, atau deskripsi...'
        }
    }

    const createTransaction = useCreateTransaction()
    const deleteMutation = useDeleteTransaction()

    const handleDelete = async (id: string) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus barang ini?')) {
            try {
                await deleteMutation.mutateAsync(id)
                refetch()
            } catch (err) {
                console.error('Failed to delete:', err)
            }
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.itemName || !formData.itemNo) {
            alert('Please fill in Item No and Item Name')
            return
        }

        try {
            const cleanAmount = formData.amount.replace(/[^0-9,.]/g, '')
            const amountValue = parseFloat(cleanAmount.replace(/\./g, "").replace(",", ".")) || 0

            await createTransaction.mutateAsync({
                itemNo: formData.itemNo,
                itemName: formData.itemName,
                date: formData.date,
                description: formData.description,
                vendor: formData.vendor || undefined,
                department: formData.department || undefined,
                stockQuantity: parseInt(formData.stockQuantity) || 0,
                amount: amountValue,
                status: formData.status,
                nomorRak: formData.nomorRak || undefined,
                kategori: formData.kategori || undefined,
                type: formData.type || undefined,
                unit: formData.unit || undefined,
                saldoAwal: formData.saldoAwal ? parseFloat(formData.saldoAwal.replace(/\./g, '').replace(/,/g, '.')) : undefined,
                saldoAkhir: formData.saldoAkhir ? parseFloat(formData.saldoAkhir.replace(/\./g, '').replace(/,/g, '.')) : undefined,
                physicalStock: formData.physicalStock ? parseFloat(formData.physicalStock.replace(/\./g, '').replace(/,/g, '.')) : undefined,
                difference: formData.difference ? parseFloat(formData.difference.replace(/\./g, '').replace(/,/g, '.')) : undefined,
                remark: formData.remark || undefined,
                tandaTangan: formData.tandaTangan || undefined
            })
            setIsAddModalOpen(false)
            setFormData({
                itemNo: '',
                itemName: '',
                date: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16),
                department: '',
                stockQuantity: '0',
                description: '',
                vendor: '',
                amount: '0',
                status: 'AVAILABLE / READY STOCK',
                nomorRak: '',
                kategori: '',
                type: '',
                unit: '',
                saldoAwal: '',
                saldoAkhir: '',
                physicalStock: '',
                difference: '',
                remark: '',
                tandaTangan: ''
            })
            refetch()
        } catch (error) {
            console.error('Failed to save transaction:', error)
            alert('Failed to save transaction. Please try again.')
        }
    }

    const getStatusDisplay = (status: string) => {
        const statusMap: Record<string, { color: string, icon: string, label: string }> = {
            'STOP / NON-AKTIF': { color: 'text-red-500 bg-red-500/10 border-red-500/20', icon: 'block', label: 'STOP' },
            'URGENT / HARUS SEGERA DI ORDER': { color: 'text-red-400 bg-red-400/10 border-red-400/20', icon: 'priority_high', label: 'URGENT' },
            'STOK KRITIS / PRIORITAS TINGGI': { color: 'text-orange-500 bg-orange-500/10 border-orange-500/20', icon: 'warning', label: 'KRITIS' },
            'DALAM PROSES PEMESANAN (PO)': { color: 'text-blue-400 bg-blue-400/10 border-blue-400/20', icon: 'shopping_cart', label: 'PO' },
            'DALAM PENGIRIMAN (IN TRANSIT)': { color: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20', icon: 'local_shipping', label: 'TRANSIT' },
            'PROSES PENERIMAAN / QC': { color: 'text-purple-400 bg-purple-400/10 border-purple-400/20', icon: 'fact_check', label: 'QC' },
            'AVAILABLE / READY STOCK': { color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20', icon: 'check_circle', label: 'READY' },
            'STOK AMAN (SAFE)': { color: 'text-green-400 bg-green-400/10 border-green-400/20', icon: 'shield', label: 'SAFE' },
            'WARNING: LOW STOCK': { color: 'text-amber-400 bg-amber-400/10 border-amber-400/20', icon: 'error', label: 'LOW' },
            'OUT OF STOCK / KOSONG': { color: 'text-slate-400 bg-slate-400/10 border-slate-400/20', icon: 'inventory_2', label: 'KOSONG' },
            'DEAD STOCK / BARANG MATI': { color: 'text-slate-600 bg-slate-600/10 border-slate-600/20', icon: 'dangerous', label: 'DEAD' },
        }

        const config = statusMap[status] || { color: 'text-slate-400 bg-slate-400/10 border-slate-400/20', icon: 'help', label: status }

        return (
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold ${config.color}`}>
                <span className="material-symbols-outlined text-[16px]">{config.icon}</span>
                <span>{config.label}</span>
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
                                </div>
                            </div>

                            {/* Navigation */}
                            <nav className="flex flex-col gap-1.5">
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname === '/dashboard' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/dashboard">
                                    <span className="material-symbols-outlined text-[20px]">dashboard</span>
                                    <span className="text-sm font-medium">Dashboard</span>
                                </Link>
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname.startsWith('/transactions') && location.pathname !== '/transactions/add' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/transactions">
                                    <span className="material-symbols-outlined text-[20px]">inventory</span>
                                    <span className="text-sm font-medium">Transactions</span>
                                </Link>
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname === '/transactions/add' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/transactions/add">
                                    <span className="material-symbols-outlined text-[22px]">add_box</span>
                                    <p className="text-sm font-medium">Add Transaction</p>
                                </Link>
                                {/* removed unwanted link */}
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname === '/reports' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/reports">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">bar_chart</span>
                                    <p className="text-sm font-medium">Reports</p>
                                </Link>
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname.startsWith('/settings') ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/settings">
                                    <span className="material-symbols-outlined text-[20px]">settings</span>
                                    <span className="text-sm font-medium">Settings</span>
                                </Link>
                            </nav>
                        </div>

                        {/* Sign Out */}
                        <div className="flex flex-col gap-2">
                            <button
                                onClick={() => window.location.href = '/login'}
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
                            <h2 className="text-white text-lg font-bold tracking-tight">Daftar Stok Barang</h2>
                            <p className="text-text-secondary text-xs">Manage your inventory items</p>
                        </div>
                        <div className="flex items-center gap-4 ml-auto">
                            <div className="hidden md:flex items-center bg-surface-dark rounded-lg px-3 py-2 border border-border-dark w-64 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                                <span className="material-symbols-outlined text-text-secondary text-[20px]">search</span>
                                <input className="bg-transparent border-none text-white text-sm ml-2 focus:ring-0 w-full placeholder:text-text-secondary/70 p-0" placeholder="Search items..." type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                            </div>
                            <div className="h-6 w-px bg-border-dark mx-1 hidden md:block"></div>
                            <button className="relative p-2 text-text-secondary hover:text-white hover:bg-surface-dark rounded-lg transition-colors">
                                <span className="material-symbols-outlined">notifications</span>
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-background-dark"></span>
                            </button>
                            <div
                                className="flex items-center gap-3 pl-1 cursor-pointer hover:opacity-80 transition-opacity rounded-lg hover:bg-white/5 px-2 py-1"
                                onClick={() => navigate('/settings')}
                                title="Buka Profil"
                            >
                                <div className="flex flex-col items-end hidden sm:flex">
                                    <p className="text-white text-sm font-medium leading-none">{session?.user?.name || 'User'}</p>
                                    <p className="text-text-secondary text-xs mt-1">{session?.user?.email || 'user@example.com'}</p>
                                </div>
                                <div className="relative">
                                    <div className="bg-primary flex items-center justify-center rounded-full size-9 ring-2 ring-border-dark text-white font-bold text-sm">
                                        {session?.user?.name?.charAt(0) || 'U'}
                                    </div>
                                    <div className="absolute bottom-0 right-0 size-2.5 bg-success rounded-full ring-2 ring-background-dark"></div>
                                </div>
                            </div>
                        </div>
                    </header>

                    <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-border-dark scrollbar-track-transparent">
                        <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
                        {/* Filters & Search */}
                        <div className="flex flex-col gap-4 bg-surface-dark p-4 rounded-xl border border-border-dark shadow-sm">
                            {/* Search Bar */}
                            <div className="relative w-full group">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors">search</span>
                                <input
                                    type="text"
                                    placeholder={getSearchPlaceholder()}
                                    className="w-full bg-background-dark border border-border-dark rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            {/* Filter Dropdowns */}
                            <div className="flex flex-col md:flex-row gap-3">
                                {/* Filter Berdasarkan Dropdown */}
                                <div className="relative flex-1 md:flex-none group">
                                    <label className="text-xs text-text-secondary uppercase tracking-wider font-semibold mb-1 block">Filter Berdasarkan</label>
                                    <select
                                        value={filterType}
                                        onChange={(e) => setFilterType(e.target.value)}
                                        className="w-full appearance-none bg-background-dark border border-border-dark rounded-lg px-4 py-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer pr-10"
                                    >
                                        <option value="kategori">Kategori</option>
                                        <option value="code">Code Barang</option>
                                        <option value="nama">Nama Barang</option>
                                        <option value="vendor">Vendor</option>
                                    </select>
                                    <span className="material-symbols-outlined absolute right-3 top-[38px] text-text-secondary pointer-events-none">expand_more</span>
                                </div>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="bg-surface-dark rounded-xl border border-border-dark shadow-sm overflow-hidden flex flex-col">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-800/50 border-b border-border-dark whitespace-nowrap">
                                            <th className="px-6 py-4 w-[60px]">
                                                <input className="h-5 w-5 rounded border-border-dark bg-surface-dark text-primary focus:ring-0 focus:ring-offset-0 cursor-pointer transition-colors" type="checkbox" />
                                            </th>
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
                                            <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border-dark/50">
                                        {isLoading ? (
                                            <tr>
                                                <td colSpan={20} className="px-6 py-8 text-center text-text-secondary">
                                                    <div className="flex justify-center mb-2">
                                                        <div className="size-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                                    </div>
                                                    Memuat data barang...
                                                </td>
                                            </tr>
                                        ) : error ? (
                                            <tr>
                                                <td colSpan={20} className="px-6 py-8 text-center text-danger">
                                                    Gagal memuat data barang
                                                </td>
                                            </tr>
                                        ) : data?.data.length === 0 ? (
                                            <tr>
                                                <td colSpan={20} className="px-6 py-8 text-center text-text-secondary">
                                                    Tidak ada data barang ditemukan
                                                </td>
                                            </tr>
                                        ) : (
                                            data?.data.map((txn) => (
                                                <tr key={txn.id} className="hover:bg-white/5 transition-colors group">
                                                    <td className="px-6 py-4">
                                                        <input className="h-5 w-5 rounded border-border-dark bg-transparent text-primary focus:ring-0 focus:ring-offset-0 cursor-pointer" type="checkbox" />
                                                    </td>
                                                    <td className="px-6 py-4 text-sm font-bold text-primary">{txn.itemNo || '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white font-medium">{txn.itemName || '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-text-secondary whitespace-nowrap">{formatDateTime(txn.date || txn.createdAt)}</td>
                                                    <td className="px-6 py-4 text-sm text-text-secondary">{txn.vendor || '-'}</td>
                                                    <td className="px-6 py-4 text-sm font-bold text-white text-right">{txn.stockQuantity}</td>
                                                    <td className="px-6 py-4 text-sm font-bold text-white whitespace-nowrap">
                                                        {txn.amount ? `Rp ${parseFloat(txn.amount).toLocaleString()}` : '-'}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-text-secondary max-w-[200px] truncate" title={txn.description}>{txn.description || '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white min-w-[150px] align-middle">{(txn as any).nomorRak || '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white min-w-[150px] align-middle">{(txn as any).kategori || '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white min-w-[150px] align-middle">{(txn as any).type || '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white min-w-[120px] align-middle">{(txn as any).unit || '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white text-right min-w-[150px] align-middle">{(txn as any).saldoAwal ? Number((txn as any).saldoAwal).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white text-right min-w-[150px] align-middle">{(txn as any).saldoAkhir ? Number((txn as any).saldoAkhir).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white text-right min-w-[150px] align-middle">{(txn as any).physicalStock ? Number((txn as any).physicalStock).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white text-right min-w-[150px] align-middle">{(txn as any).difference ? Number((txn as any).difference).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white min-w-[200px] align-middle">{(txn as any).remark || '-'}</td>
                                                    <td className="px-6 py-4 text-sm text-white min-w-[220px] align-middle">{(txn as any).tandaTangan || '-'}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        {getStatusDisplay(txn.status)}
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button
                                                            onClick={() => handleDelete(txn.id)}
                                                            className="p-1.5 rounded-lg text-text-secondary hover:text-danger hover:bg-danger/10 transition-colors"
                                                            title="Hapus Barang"
                                                        >
                                                            <span className="material-symbols-outlined text-[20px]">delete</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="flex items-center justify-between px-6 py-4 border-t border-border-dark bg-surface-dark">
                                <p className="text-text-secondary text-sm">
                                    Menampilkan <span className="text-white font-medium">{data?.data.length ? (currentPage - 1) * limit + 1 : 0}-{Math.min(currentPage * limit, data?.pagination?.total || 0)}</span> dari <span className="text-white font-medium">{data?.pagination?.total || 0}</span> barang
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1 || isLoading}
                                        className="px-4 py-2 border border-border-dark rounded-lg text-sm font-medium text-text-secondary hover:text-white hover:bg-background-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        Sebelumnya
                                    </button>
                                    <button
                                        onClick={() => setCurrentPage(p => p + 1)}
                                        disabled={currentPage >= (data?.pagination?.totalPages || 0) || isLoading}
                                        className="px-4 py-2 border border-border-dark rounded-lg text-sm font-medium text-text-secondary hover:text-white hover:bg-background-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        Selanjutnya
                                    </button>
                                </div>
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
                            <button
                                onClick={() => setIsAddModalOpen(true)}
                                className="flex-1 sm:flex-none h-10 px-6 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 transform active:scale-95"
                            >
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
                                Tambah Barang (Modal)
                            </button>
                            <Link to="/transactions/add" className="h-10 px-6 rounded-lg border border-primary text-primary text-sm font-medium hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>open_in_new</span>
                                Halaman Terpisah
                            </Link>
                        </div>
                    </div>
                </main>
            </div>

            {/* Add Transaction Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setIsAddModalOpen(false)}>
                    <div className="bg-surface-dark rounded-2xl border border-border-dark shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between p-6 border-b border-border-dark">
                            <h3 className="text-xl font-bold text-white">Transactions</h3>
                            <button
                                onClick={() => setIsAddModalOpen(false)}
                                className="p-2 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="flex flex-col max-h-[calc(90vh-120px)] overflow-y-auto">
                            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Item No (Code Barang)</label>
                                        <input
                                            type="text"
                                            value={formData.itemNo}
                                            onChange={(e) => setFormData({ ...formData, itemNo: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                            placeholder="Contoh: SFASPAR300063"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Nama Barang</label>
                                        <input
                                            type="text"
                                            value={formData.itemName}
                                            onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                            placeholder="Contoh: IF MULTIWAVE EMIT.CS"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Jumlah Stock</label>
                                        <input
                                            type="number"
                                            value={formData.stockQuantity}
                                            onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                            placeholder="0"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Keterangan</label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg p-4 text-white text-sm resize-none"
                                            placeholder="Masukkan detail atau catatan..."
                                            rows={3}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Nomor Rak</label>
                                        <input
                                            type="text"
                                            value={formData.nomorRak}
                                            onChange={(e) => setFormData({ ...formData, nomorRak: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Kategori</label>
                                        <select
                                            value={formData.kategori}
                                            onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm appearance-none cursor-pointer"
                                        >
                                            <option value="">Pilih Kategori</option>
                                            <option value="Electrical">Electrical</option>
                                            <option value="Mechanic">Mechanic</option>
                                            <option value="Umum">Umum</option>
                                            <option value="Compsumable">Compsumable</option>
                                            <option value="Mesin">Mesin</option>
                                            <option value="Utility">Utility</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Type</label>
                                        <input
                                            type="text"
                                            value={formData.type}
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Unit</label>
                                        <input
                                            type="text"
                                            value={formData.unit}
                                            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Remark</label>
                                        <input
                                            type="text"
                                            value={formData.remark}
                                            onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Nama Vendor</label>
                                        <input
                                            type="text"
                                            value={formData.vendor}
                                            onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                            placeholder="e.g. AWS Web Services"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Status</label>
                                        <select
                                            value={formData.status}
                                            onChange={(e) => setFormData({ ...formData, status: e.target.value as InventoryStatus })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm appearance-none cursor-pointer"
                                        >
                                            <option value="STOP / NON-AKTIF">STOP / NON-AKTIF</option>
                                            <option value="URGENT / HARUS SEGERA DI ORDER">URGENT / HARUS SEGERA DI ORDER</option>
                                            <option value="STOK KRITIS / PRIORITAS TINGGI">STOK KRITIS / PRIORITAS TINGGI</option>
                                            <option value="DALAM PROSES PEMESANAN (PO)">DALAM PROSES PEMESANAN (PO)</option>
                                            <option value="DALAM PENGIRIMAN (IN TRANSIT)">DALAM PENGIRIMAN (IN TRANSIT)</option>
                                            <option value="PROSES PENERIMAAN / QC">PROSES PENERIMAAN / QC</option>
                                            <option value="AVAILABLE / READY STOCK">AVAILABLE / READY STOCK</option>
                                            <option value="STOK AMAN (SAFE)">STOK AMAN (SAFE)</option>
                                            <option value="WARNING: LOW STOCK">WARNING: LOW STOCK</option>
                                            <option value="OUT OF STOCK / KOSONG">OUT OF STOCK / KOSONG</option>
                                            <option value="DEAD STOCK / BARANG MATI">DEAD STOCK / BARANG MATI</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Estimasi Harga (Optional)</label>
                                        <input
                                            type="text"
                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                            placeholder="0"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Tanggal Transaksi</label>
                                        <input
                                            type="datetime-local"
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all [color-scheme:dark]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Saldo Awal</label>
                                        <input
                                            type="text"
                                            value={formData.saldoAwal}
                                            onChange={(e) => setFormData({ ...formData, saldoAwal: e.target.value })}
                                            onBlur={(e) => {
                                                const val = e.target.value.replace(/\./g, '').replace(/,/g, '.');
                                                if (val && !isNaN(Number(val))) setFormData({ ...formData, saldoAwal: Number(val).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) });
                                            }}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all font-mono"
                                            placeholder="0,00"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Saldo Akhir</label>
                                        <input
                                            type="text"
                                            value={formData.saldoAkhir}
                                            onChange={(e) => setFormData({ ...formData, saldoAkhir: e.target.value })}
                                            onBlur={(e) => {
                                                const val = e.target.value.replace(/\./g, '').replace(/,/g, '.');
                                                if (val && !isNaN(Number(val))) setFormData({ ...formData, saldoAkhir: Number(val).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) });
                                            }}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all font-mono"
                                            placeholder="0,00"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Physical Stock</label>
                                        <input
                                            type="text"
                                            value={formData.physicalStock}
                                            onChange={(e) => setFormData({ ...formData, physicalStock: e.target.value })}
                                            onBlur={(e) => {
                                                const val = e.target.value.replace(/\./g, '').replace(/,/g, '.');
                                                if (val && !isNaN(Number(val))) setFormData({ ...formData, physicalStock: Number(val).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) });
                                            }}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all font-mono"
                                            placeholder="0,00"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Difference</label>
                                        <input
                                            type="text"
                                            value={formData.difference}
                                            onChange={(e) => setFormData({ ...formData, difference: e.target.value })}
                                            onBlur={(e) => {
                                                const val = e.target.value.replace(/\./g, '').replace(/,/g, '.');
                                                if (val && !isNaN(Number(val))) setFormData({ ...formData, difference: Number(val).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) });
                                            }}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all font-mono"
                                            placeholder="0,00"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">Tanda Tangan Petugas Opname</label>
                                        <input
                                            type="text"
                                            value={formData.tandaTangan}
                                            onChange={(e) => setFormData({ ...formData, tandaTangan: e.target.value })}
                                            className="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                            placeholder="Nama Petugas"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 p-6 border-t border-border-dark bg-slate-800/50">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="h-10 px-6 rounded-lg border border-border-dark text-white text-sm font-medium hover:bg-surface-dark transition-colors"
                                >
                                    BATAL
                                </button>
                                <button
                                    type="submit"
                                    disabled={createTransaction.isPending}
                                    className="h-10 px-8 rounded-lg bg-primary text-white text-sm font-bold shadow-lg shadow-primary/25 hover:bg-primary-hover hover:shadow-primary/40 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {createTransaction.isPending ? (
                                        <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <span className="material-symbols-outlined text-[18px]">check</span>
                                    )}
                                    {createTransaction.isPending ? 'MENYIMPAN...' : 'SIMPAN'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
