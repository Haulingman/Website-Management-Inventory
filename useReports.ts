import { useQuery } from '@tanstack/react-query'
import { reportService, ReportSummary, ReportFilters } from '../services/report.service'

export const reportKeys = {
    all: ['reports'] as const,
    summaries: () => [...reportKeys.all, 'summary'] as const,
    summary: (filters?: ReportFilters) =>
        [...reportKeys.summaries(), filters] as const,
}

export function useReportSummary(filters?: ReportFilters) {
    return useQuery<ReportSummary>({
        queryKey: reportKeys.summary(filters),
        queryFn: () => reportService.getSummary(filters),
        staleTime: 60 * 1000, // 1 minute
    })
}
