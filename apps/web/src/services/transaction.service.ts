import { apiClient } from '../lib/api-client'

// ─── Types ───────────────────────────────────────────────

export type InventoryStatus =
    | 'STOP / NON-AKTIF'
    | 'URGENT / HARUS SEGERA DI ORDER'
    | 'STOK KRITIS / PRIORITAS TINGGI'
    | 'DALAM PROSES PEMESANAN (PO)'
    | 'DALAM PENGIRIMAN (IN TRANSIT)'
    | 'PROSES PENERIMAAN / QC'
    | 'AVAILABLE / READY STOCK'
    | 'STOK AMAN (SAFE)'
    | 'WARNING: LOW STOCK'
    | 'OUT OF STOCK / KOSONG'
    | 'DEAD STOCK / BARANG MATI'

export interface Transaction {
    id: string
    itemNo: string | null
    itemName: string | null
    date: string
    description: string
    vendor: string | null
    categoryId: string | null
    categoryName: string | null
    categoryColor: string | null
    department: string | null
    amount: string
    stockQuantity: number
    status: InventoryStatus
    notes: string | null
    receiptUrl: string | null
    createdAt: string
}

export interface TransactionListResponse {
    data: Transaction[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}

export interface CreateTransactionInput {
    itemNo?: string | null
    itemName?: string | null
    date?: string | null
    description: string
    vendor?: string | null
    categoryId?: string | null
    department?: string | null
    amount?: number
    stockQuantity?: number
    status?: InventoryStatus
    notes?: string | null
    receiptUrl?: string | null
}

export interface UpdateTransactionInput extends Partial<CreateTransactionInput> { }

export interface TransactionFilters {
    page?: number
    limit?: number
    search?: string
    status?: string
    department?: string
    categoryId?: string
}

// ─── Service ─────────────────────────────────────────────

export const transactionService = {
    list(filters?: TransactionFilters): Promise<TransactionListResponse> {
        return apiClient.get<TransactionListResponse>('/transactions', {
            params: filters as Record<string, string | number | undefined>,
        })
    },

    getById(id: string): Promise<Transaction> {
        return apiClient.get<Transaction>(`/transactions/${id}`)
    },

    create(data: CreateTransactionInput): Promise<Transaction> {
        return apiClient.post<Transaction>('/transactions', { body: data })
    },

    update(id: string, data: UpdateTransactionInput): Promise<Transaction> {
        return apiClient.patch<Transaction>(`/transactions/${id}`, { body: data })
    },

    delete(id: string): Promise<{ message: string }> {
        return apiClient.delete<{ message: string }>(`/transactions/${id}`)
    },
}
