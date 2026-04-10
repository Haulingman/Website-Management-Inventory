import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'

export default function AddBudgetPage() {
    const navigate = useNavigate()
    const { data: session } = useSession()
    const [formData, setFormData] = useState({
        name: '',
        amount: '',
        date: '',
        department: '',
        category: '',
        notes: ''
    })

    const handleSignOut = async () => {
        await signOut()
        navigate('/login')
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Budget data:', formData)
        // TODO: Add API call to save budget
        navigate('/dashboard')
    }

    const handleCancel = () => {
        navigate('/dashboard')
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
                                    AI
                                </div>
                                <div className="flex flex-col">
                                    <h1 className="text-white text-base font-bold leading-none tracking-tight">Budgeting AI</h1>
                                    <p className="text-text-secondary text-xs font-normal mt-1">Finance Corp</p>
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
                            <h2 className="text-lg font-bold text-white tracking-tight hidden sm:block">Add Budget</h2>
                        </div>
                        <div className="flex items-center gap-6 justify-end flex-1">
                            {/* Search */}
                            <div className="relative max-w-sm w-full hidden md:block group">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors text-[20px]">search</span>
                                <input
                                    className="w-full bg-surface-dark border border-border-dark rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-text-secondary transition-all"
                                    placeholder="Search transactions, budgets..."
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
                                <div className="flex items-center gap-3 pl-1 cursor-pointer hover:opacity-80 transition-opacity">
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
                                    <span className="material-symbols-outlined text-text-secondary text-sm hidden sm:block">expand_more</span>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-border-dark scrollbar-track-transparent">
                        <div className="max-w-3xl mx-auto py-4">
                            {/* Page Header */}
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-white">Create New Budget Record</h3>
                                <p className="text-text-secondary text-sm mt-1">Fill in the details below or upload a receipt for AI-powered data entry.</p>
                            </div>

                            {/* Form Card */}
                            <div className="bg-surface-dark rounded-2xl border border-border-dark shadow-xl overflow-hidden">
                                <div className="p-8">
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* AI Receipt Scanner */}
                                        <div className="relative group cursor-pointer">
                                            <label className="block text-sm font-semibold text-white mb-2">AI Receipt Scanner</label>
                                            <div className="border-2 border-dashed border-border-dark group-hover:border-primary/50 bg-slate-900/40 rounded-xl p-8 transition-all flex flex-col items-center justify-center gap-3 text-center">
                                                <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform">
                                                    <span className="material-symbols-outlined text-[32px]">document_scanner</span>
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <p className="text-white font-medium">Drop your receipt here</p>
                                                    <p className="text-text-secondary text-xs">Supports PDF, PNG, JPG (Max 5MB)</p>
                                                </div>
                                                <button className="mt-2 text-xs font-bold text-primary hover:text-white uppercase tracking-wider" type="button">
                                                    Browse Files
                                                </button>
                                            </div>
                                            <div className="mt-2 flex items-center gap-2 text-[11px] text-primary/80">
                                                <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                                                <span>AI will automatically populate fields based on the scan.</span>
                                            </div>
                                        </div>

                                        {/* Form Fields */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Transaction Name */}
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-semibold text-white mb-2" htmlFor="name">
                                                    Transaction Name
                                                </label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full bg-slate-900 border border-border-dark rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-600"
                                                    placeholder="e.g. Q4 Cloud Subscription"
                                                />
                                            </div>

                                            {/* Amount */}
                                            <div>
                                                <label className="block text-sm font-semibold text-white mb-2" htmlFor="amount">
                                                    Amount
                                                </label>
                                                <div className="relative">
                                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                        <span className="text-text-secondary text-sm font-bold">Rp</span>
                                                    </div>
                                                    <input
                                                        type="text"
                                                        id="amount"
                                                        name="amount"
                                                        value={formData.amount}
                                                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                                        className="w-full bg-slate-900 border border-border-dark rounded-lg py-3 pl-11 pr-4 text-white text-sm font-bold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                                        placeholder="0"
                                                    />
                                                </div>
                                            </div>

                                            {/* Date */}
                                            <div>
                                                <label className="block text-sm font-semibold text-white mb-2" htmlFor="date">
                                                    Date
                                                </label>
                                                <input
                                                    type="date"
                                                    id="date"
                                                    name="date"
                                                    value={formData.date}
                                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                    className="w-full bg-slate-900 border border-border-dark rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                                />
                                            </div>

                                            {/* Department */}
                                            <div>
                                                <label className="block text-sm font-semibold text-white mb-2" htmlFor="department">
                                                    Department
                                                </label>
                                                <select
                                                    id="department"
                                                    name="department"
                                                    value={formData.department}
                                                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                                    className="w-full bg-slate-900 border border-border-dark rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                                                >
                                                    <option value="" disabled>Select Department</option>
                                                    <option value="marketing">Marketing</option>
                                                    <option value="it">IT Infrastructure</option>
                                                    <option value="operations">Operations</option>
                                                    <option value="hr">Human Resources</option>
                                                    <option value="finance">Finance</option>
                                                </select>
                                            </div>

                                            {/* Category */}
                                            <div>
                                                <label className="block text-sm font-semibold text-white mb-2" htmlFor="category">
                                                    Category
                                                </label>
                                                <select
                                                    id="category"
                                                    name="category"
                                                    value={formData.category}
                                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                    className="w-full bg-slate-900 border border-border-dark rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                                                >
                                                    <option value="" disabled>Select Category</option>
                                                    <option value="software">Software Subscription</option>
                                                    <option value="travel">Business Travel</option>
                                                    <option value="office">Office Supplies</option>
                                                    <option value="advertising">Digital Advertising</option>
                                                    <option value="consulting">Professional Services</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Notes */}
                                        <div>
                                            <label className="block text-sm font-semibold text-white mb-2" htmlFor="notes">
                                                Notes (Optional)
                                            </label>
                                            <textarea
                                                id="notes"
                                                name="notes"
                                                value={formData.notes}
                                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                                className="w-full bg-slate-900 border border-border-dark rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none placeholder:text-slate-600"
                                                placeholder="Provide any additional context..."
                                                rows={3}
                                            />
                                        </div>

                                        {/* Form Footer */}
                                        <div className="pt-6 border-t border-border-dark flex items-center justify-end gap-4">
                                            <button
                                                type="button"
                                                onClick={handleCancel}
                                                className="px-6 py-2.5 rounded-lg text-sm font-semibold text-text-secondary hover:text-white hover:bg-white/5 transition-all"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="px-8 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                                                Save Transaction
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>

                            {/* Pro Tip */}
                            <div className="mt-6 bg-primary/10 border border-primary/20 rounded-xl p-4 flex gap-4">
                                <span className="material-symbols-outlined text-primary">lightbulb</span>
                                <div className="flex flex-col gap-1">
                                    <p className="text-sm font-bold text-white leading-none">Pro Tip</p>
                                    <p className="text-xs text-text-secondary">
                                        You can bulk upload receipts in the 'Transactions' page to save more time with automated AI processing.
                                    </p>
                                </div>
                            </div>

                            <div className="h-10"></div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
