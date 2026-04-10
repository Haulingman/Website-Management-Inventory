import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    budgetService,
    BudgetListResponse,
    CreateBudgetInput,
    UpdateBudgetInput,
    BudgetFilters,
} from '../services/budget.service'

export const budgetKeys = {
    all: ['budgets'] as const,
    lists: () => [...budgetKeys.all, 'list'] as const,
    list: (filters?: BudgetFilters) =>
        [...budgetKeys.lists(), filters] as const,
}

export function useBudgets(filters?: BudgetFilters) {
    return useQuery<BudgetListResponse>({
        queryKey: budgetKeys.list(filters),
        queryFn: () => budgetService.list(filters),
    })
}

export function useCreateBudget() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: CreateBudgetInput) => budgetService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: budgetKeys.lists() })
            queryClient.invalidateQueries({ queryKey: ['dashboard'] })
        },
    })
}

export function useUpdateBudget() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateBudgetInput }) =>
            budgetService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: budgetKeys.lists() })
            queryClient.invalidateQueries({ queryKey: ['dashboard'] })
        },
    })
}

export function useDeleteBudget() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => budgetService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: budgetKeys.lists() })
            queryClient.invalidateQueries({ queryKey: ['dashboard'] })
        },
    })
}
