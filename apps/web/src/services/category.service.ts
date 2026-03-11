import { apiClient } from '../lib/api-client'

// ─── Types ───────────────────────────────────────────────

export interface Category {
    id: string
    userId: string
    name: string
    color: string
    icon: string | null
    type: 'expense' | 'income'
    budgetLimit: string | null
    createdAt: string
}

export interface CreateCategoryInput {
    name: string
    color?: string
    icon?: string
    type?: 'expense' | 'income'
    budgetLimit?: number | null
}

export interface UpdateCategoryInput extends Partial<CreateCategoryInput> { }

export interface CategoryFilters {
    type?: string
}

// ─── Service ─────────────────────────────────────────────

export const categoryService = {
    list(filters?: CategoryFilters): Promise<Category[]> {
        return apiClient.get<Category[]>('/categories', {
            params: filters as Record<string, string | number | undefined>,
        })
    },

    create(data: CreateCategoryInput): Promise<Category> {
        return apiClient.post<Category>('/categories', { body: data })
    },

    update(id: string, data: UpdateCategoryInput): Promise<Category> {
        return apiClient.patch<Category>(`/categories/${id}`, { body: data })
    },

    delete(id: string): Promise<{ message: string }> {
        return apiClient.delete<{ message: string }>(`/categories/${id}`)
    },
}
