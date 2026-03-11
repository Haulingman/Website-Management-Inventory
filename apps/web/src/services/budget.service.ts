import { apiClient } from '../lib/api-client'

// ─── Types ───────────────────────────────────────────────

export interface Budget {
    id: string
    name: string
    amount: string
    spent: string
    date: string
    department: string | null
    categoryId: string | null
    categoryName: string | null
    categoryColor: string | null
    notes: string | null
    createdAt: string
}

export interface BudgetListResponse {
    data: Budget[]
    summary: {
        totalAllocated: number
        totalSpent: number
        remaining: number
    }
}

export interface CreateBudgetInput {
    name: string
    amount: number
    date: string
    department?: string
    categoryId?: string | null
    notes?: string
}

export interface UpdateBudgetInput extends Partial<CreateBudgetInput> {
    spent?: number
}

export interface BudgetFilters {
    department?: string
}

// ─── Service ─────────────────────────────────────────────

export const budgetService = {
    list(filters?: BudgetFilters): Promise<BudgetListResponse> {
        return apiClient.get<BudgetListResponse>('/budgets', {
            params: filters as Record<string, string | number | undefined>,
        })
    },

    create(data: CreateBudgetInput): Promise<Budget> {
        return apiClient.post<Budget>('/budgets', { body: data })
    },

    update(id: string, data: UpdateBudgetInput): Promise<Budget> {
        return apiClient.patch<Budget>(`/budgets/${id}`, { body: data })
    },

    delete(id: string): Promise<{ message: string }> {
        return apiClient.delete<{ message: string }>(`/budgets/${id}`)
    },
}
