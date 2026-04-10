import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    transactionService,
    TransactionListResponse,
    Transaction,
    CreateTransactionInput,
    UpdateTransactionInput,
    TransactionFilters,
} from '../services/transaction.service'
import { reportKeys } from './useReports'

export const transactionKeys = {
    all: ['transactions'] as const,
    lists: () => [...transactionKeys.all, 'list'] as const,
    list: (filters?: TransactionFilters) =>
        [...transactionKeys.lists(), filters] as const,
    details: () => [...transactionKeys.all, 'detail'] as const,
    detail: (id: string) => [...transactionKeys.details(), id] as const,
}

export function useTransactions(filters?: TransactionFilters) {
    return useQuery<TransactionListResponse>({
        queryKey: transactionKeys.list(filters),
        queryFn: () => transactionService.list(filters),
    })
}

export function useTransaction(id: string) {
    return useQuery<Transaction>({
        queryKey: transactionKeys.detail(id),
        queryFn: () => transactionService.getById(id),
        enabled: !!id,
    })
}

export function useCreateTransaction() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: CreateTransactionInput) =>
            transactionService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: transactionKeys.lists() })
            queryClient.invalidateQueries({ queryKey: ['dashboard'] })
            queryClient.invalidateQueries({ queryKey: reportKeys.all })
        },
    })
}

export function useUpdateTransaction() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateTransactionInput }) =>
            transactionService.update(id, data),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: transactionKeys.lists() })
            queryClient.invalidateQueries({
                queryKey: transactionKeys.detail(variables.id),
            })
            queryClient.invalidateQueries({ queryKey: ['dashboard'] })
        },
    })
}

export function useDeleteTransaction() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => transactionService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: transactionKeys.lists() })
            queryClient.invalidateQueries({ queryKey: ['dashboard'] })
        },
    })
}
