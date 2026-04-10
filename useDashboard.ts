import { useQuery } from '@tanstack/react-query'
import { dashboardService, DashboardSummary } from '../services/dashboard.service'

export const dashboardKeys = {
    all: ['dashboard'] as const,
    summary: (period: string) => [...dashboardKeys.all, 'summary', period] as const,
}

export function useDashboardSummary(period: string = 'month', enabled: boolean = true) {
    return useQuery<DashboardSummary>({
        queryKey: dashboardKeys.summary(period),
        queryFn: () => dashboardService.getSummary(period),
        staleTime: 30 * 1000, // 30 seconds
        enabled,
    })
}
