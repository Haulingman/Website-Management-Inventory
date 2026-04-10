import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    categoryService,
    Category,
    CreateCategoryInput,
    UpdateCategoryInput,
    CategoryFilters,
} from '../services/category.service'

export const categoryKeys = {
    all: ['categories'] as const,
    lists: () => [...categoryKeys.all, 'list'] as const,
    list: (filters?: CategoryFilters) =>
        [...categoryKeys.lists(), filters] as const,
}

export function useCategories(filters?: CategoryFilters) {
    return useQuery<Category[]>({
        queryKey: categoryKeys.list(filters),
        queryFn: () => categoryService.list(filters),
    })
}

export function useCreateCategory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: CreateCategoryInput) => categoryService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
        },
    })
}

export function useUpdateCategory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateCategoryInput }) =>
            categoryService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
        },
    })
}

export function useDeleteCategory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => categoryService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
        },
    })
}
