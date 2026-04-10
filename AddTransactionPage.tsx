import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'
import { useCreateTransaction } from '../hooks/useTransactions'
import type { InventoryStatus } from '../services/transaction.service'

export default function AddTransactionPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const { data: session } = useSession()
    const createTransaction = useCreateTransaction()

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

    const handleSignOut = async () => {
        await signOut()
        navigate('/login')
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.itemName || !formData.itemNo) {
            alert('Please fill in Item No and Item Name')
            return
        }

        try {
            // Clean the amount string: remove everything except digits and decimal separators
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
            navigate('/transactions')
        } catch (error) {
            console.error('Failed to save transaction:', error)
            alert('Failed to save transaction. Please try again.')
        }
    }

    const handleCancel = () => {
        navigate('/transactions')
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
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">dashboard</span>
                                    <p className="text-sm font-medium">Dashboard</p>
                                </Link>
                                <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-all duration-200 group" to="/transactions">
                                    <span className="material-symbols-outlined text-[22px]">inventory</span>
                                    <p className="text-sm font-medium">Transactions</p>
                                </Link>
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname === '/transactions/add' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/transactions/add">
                                    <span className="material-symbols-outlined text-[22px]">add_box</span>
                                    <p className="text-sm font-medium">Add Transaction</p>
                                </Link>
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname === '/reports' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/reports">
                                    <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">bar_chart</span>
                                    <p className="text-sm font-medium">Reports</p>
                                </Link>
                                <Link className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${location.pathname.startsWith('/settings') ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:text-white hover:bg-surface-dark'}`} to="/settings">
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
                            {/* Breadcrumb */}
                            <div className="flex items-center gap-4 text-sm">
                                <Link to="/transactions" className="p-2 rounded-lg text-text-secondary hover:text-white hover:bg-surface-dark transition-colors">
                                    <span className="material-symbols-outlined">arrow_back</span>
                                </Link>
                                <div className="flex items-center gap-2">
                                    <Link to="/dashboard" className="text-text-secondary hover:text-white transition-colors">Dashboard</Link>
                                    <span className="material-symbols-outlined text-xs text-text-secondary">chevron_right</span>
                                    <Link to="/transactions" className="text-text-secondary hover:text-white transition-colors">Stok Barang</Link>
                                    <span className="material-symbols-outlined text-xs text-text-secondary">chevron_right</span>
                                    <span className="text-white font-medium">Tambah Baru</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 justify-end flex-1">
                            {/* Search */}
                            <div className="relative max-w-sm w-full hidden md:block group">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors text-[20px]">search</span>
                                <input
                                    className="w-full bg-surface-dark border border-border-dark rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-text-secondary transition-all"
                                    placeholder="Search..."
                                    type="text"
                                />
                            </div>
                            {/* Notification & Profile */}
                            <div className="flex items-center gap-4">
                                <button className="relative p-2 rounded-full text-text-secondary hover:text-white hover:bg-surface-dark transition-colors">
                                    <span className="material-symbols-outlined">notifications</span>
                                    <span className="absolute top-2 right-2 size-2 bg-danger rounded-full ring-2 ring-background-dark"></span>
                                </button>
                                <div className="h-6 w-px bg-border-dark hidden sm:block"></div>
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
                        </div>
                    </header>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8 scrollbar-thin scrollbar-thumb-border-dark scrollbar-track-transparent">
                        <div className="max-w-5xl mx-auto flex flex-col gap-6">
                            {/* Page Header */}
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={handleCancel}
                                            className="p-2 rounded-full hover:bg-surface-dark text-text-secondary hover:text-white transition-all group"
                                            title="Kembali"
                                        >
                                            <span className="material-symbols-outlined text-2xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
                                        </button>
                                        <h2 className="text-3xl font-bold text-white tracking-tight">Transactions</h2>
                                    </div>
                                    <p className="text-text-secondary ml-11">Masukkan detail barang baru ke dalam sistem inventaris.</p>
                                </div>
                                <button className="group flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500/10 to-primary/10 border border-primary/30 hover:border-primary/60 hover:bg-primary/20 text-white px-4 py-2.5 rounded-lg transition-all duration-300">
                                    <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors text-[20px]">auto_awesome</span>
                                    <span className="text-sm font-semibold tracking-wide text-primary group-hover:text-white">Auto-fill with AI Scan</span>
                                </button>
                            </div>

                            {/* Form Card */}
                            <div className="bg-surface-dark rounded-2xl border border-border-dark shadow-xl overflow-hidden">
                                <form onSubmit={handleSubmit} className="flex flex-col">
                                    <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6">
                                        {/* Left Column */}
                                        <div className="md:col-span-6 flex flex-col gap-6">
                                            {/* Item No (Code Barang) */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Item No (Code Barang)</label>
                                                <input
                                                    type="text"
                                                    value={formData.itemNo}
                                                    onChange={(e) => setFormData({ ...formData, itemNo: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                    placeholder="Contoh: SFASPAR300063"
                                                />
                                            </div>

                                            {/* Item Name (Nama Barang) */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Nama Barang</label>
                                                <input
                                                    type="text"
                                                    value={formData.itemName}
                                                    onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                    placeholder="Contoh: IF MULTIWAVE EMIT.CS"
                                                />
                                            </div>

                                            {/* Stock Quantity */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Jumlah Stock</label>
                                                <div className="relative group">
                                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors">inventory_2</span>
                                                    <input
                                                        type="number"
                                                        value={formData.stockQuantity}
                                                        onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                                                        className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 pl-10 pr-4 text-white text-sm placeholder:text-text-secondary transition-all"
                                                        placeholder="0"
                                                    />
                                                </div>
                                            </div>

                                            {/* Keterangan */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Keterangan</label>
                                                <textarea
                                                    value={formData.description}
                                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg p-4 text-white text-sm resize-none placeholder:text-text-secondary/50"
                                                    placeholder="Masukkan detail atau catatan..."
                                                    rows={4}
                                                />
                                            </div>

                                            {/* Nomor Rak */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Nomor Rak</label>
                                                <input
                                                    type="text"
                                                    value={formData.nomorRak}
                                                    onChange={(e) => setFormData({ ...formData, nomorRak: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                />
                                            </div>

                                            {/* Kategori */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Kategori</label>
                                                <select
                                                    value={formData.kategori}
                                                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm appearance-none cursor-pointer"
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

                                            {/* Type */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Type</label>
                                                <input
                                                    type="text"
                                                    value={formData.type}
                                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                />
                                            </div>

                                            {/* Unit */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Unit</label>
                                                <input
                                                    type="text"
                                                    value={formData.unit}
                                                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                />
                                            </div>

                                            {/* Remark */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Remark</label>
                                                <input
                                                    type="text"
                                                    value={formData.remark}
                                                    onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                />
                                            </div>
                                        </div>

                                        {/* Right Column */}
                                        <div className="md:col-span-6 flex flex-col gap-6">
                                            {/* Tanggal Transaksi */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Tanggal Transaksi</label>
                                                <div className="relative group">
                                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors">calendar_month</span>
                                                    <input
                                                        type="datetime-local"
                                                        value={formData.date}
                                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                        className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 pl-10 pr-4 text-white text-sm transition-all [color-scheme:dark]"
                                                    />
                                                </div>
                                            </div>

                                            {/* Vendor Name */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Nama Vendor</label>
                                                <div className="relative group">
                                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors">store</span>
                                                    <input
                                                        type="text"
                                                        value={formData.vendor}
                                                        onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                                                        className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 pl-10 pr-4 text-white text-sm placeholder:text-text-secondary transition-all"
                                                        placeholder="e.g. AWS Web Services"
                                                    />
                                                </div>
                                            </div>

                                            {/* Status/Priority */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Status / Priority</label>
                                                <div className="relative">
                                                    <select
                                                        value={formData.status}
                                                        onChange={(e) => setFormData({ ...formData, status: e.target.value as InventoryStatus })}
                                                        className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm appearance-none cursor-pointer"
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
                                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none">expand_more</span>
                                                </div>
                                            </div>

                                            {/* Amount (Optional Price) */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Estimasi Harga (Optional)</label>
                                                <div className="relative group">
                                                    <div className="absolute left-0 top-0 bottom-0 px-4 bg-slate-700 rounded-l-lg flex items-center justify-center border-r border-border-dark transition-colors group-focus-within:bg-primary">
                                                        <span className="text-white text-sm font-bold">Rp</span>
                                                    </div>
                                                    <input
                                                        type="text"
                                                        value={formData.amount}
                                                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                                        className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 pl-16 pr-4 text-white text-sm font-mono placeholder:text-text-secondary/40 transition-all"
                                                        placeholder="0"
                                                    />
                                                </div>
                                            </div>

                                            {/* Saldo Awal */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Saldo Awal</label>
                                                <input
                                                    type="number"
                                                    value={formData.saldoAwal}
                                                    onChange={(e) => setFormData({ ...formData, saldoAwal: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                    placeholder="0"
                                                />
                                            </div>

                                            {/* Saldo Akhir */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Saldo Akhir</label>
                                                <input
                                                    type="number"
                                                    value={formData.saldoAkhir}
                                                    onChange={(e) => setFormData({ ...formData, saldoAkhir: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                    placeholder="0"
                                                />
                                            </div>

                                            {/* Physical Stock */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Physical Stock</label>
                                                <input
                                                    type="number"
                                                    value={formData.physicalStock}
                                                    onChange={(e) => setFormData({ ...formData, physicalStock: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                    placeholder="0"
                                                />
                                            </div>

                                            {/* Difference */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Difference</label>
                                                <input
                                                    type="number"
                                                    value={formData.difference}
                                                    onChange={(e) => setFormData({ ...formData, difference: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                    placeholder="0"
                                                />
                                            </div>

                                            {/* Tanda Tangan */}
                                            <div className="flex flex-col gap-2">
                                                <label className="text-text-secondary text-sm font-medium">Tanda Tangan Petugas Opname</label>
                                                <input
                                                    type="text"
                                                    value={formData.tandaTangan}
                                                    onChange={(e) => setFormData({ ...formData, tandaTangan: e.target.value })}
                                                    className="w-full bg-surface-dark border border-border-dark focus:border-primary focus:ring-1 focus:ring-primary rounded-lg h-11 px-4 text-white text-sm transition-all"
                                                    placeholder="Nama Petugas"
                                                />
                                            </div>

                                            {/* Receipt Upload */}
                                            <div className="flex flex-col gap-2 flex-1">
                                                <label className="text-text-secondary text-sm font-medium flex justify-between">
                                                    <span>Dokumen Pendukung</span>
                                                    <span className="text-xs text-text-secondary/70">Max 5MB</span>
                                                </label>
                                                <div className="flex-1 min-h-[160px] w-full border-2 border-dashed border-border-dark hover:border-primary/50 bg-surface-dark/30 rounded-lg flex flex-col items-center justify-center p-6 text-center transition-colors cursor-pointer group">
                                                    <div className="bg-surface-dark rounded-full p-3 mb-3 group-hover:bg-primary/20 transition-colors">
                                                        <span className="material-symbols-outlined text-text-secondary group-hover:text-primary text-2xl">cloud_upload</span>
                                                    </div>
                                                    <p className="text-white text-sm font-medium mb-1">Klik untuk upload atau drag & drop</p>
                                                    <p className="text-text-secondary text-xs">PDF, JPG, atau PNG</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Form Footer */}
                                    <div className="px-6 md:px-8 py-5 border-t border-border-dark bg-slate-800/50 flex justify-end gap-3">
                                        <button
                                            type="button"
                                            onClick={handleCancel}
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

                            {/* Help Link */}
                            <div className="flex justify-center mt-2">
                                <p className="text-text-secondary text-xs">
                                    Butuh bantuan? <a className="text-primary hover:underline" href="#">Baca dokumentasi</a> tentang pengelolaan inventaris.
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div >
    )
}
