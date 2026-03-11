import { apiClient } from '../lib/api-client'

// ─── Types ───────────────────────────────────────────────

export interface DashboardSummary {
    totalTransactions: number
    totalStock: number
    stockStats: {
        safe: number
        warning: number
        critical: number
        other: number
    }
    demandTrend: DemandTrendItem[]
    recentTransactions: RecentTransaction[]
}

export interface DemandTrendItem {
    label: string
    value: string
    amount: string
}

export interface CategoryBreakdownItem {
    categoryId: string | null
    categoryName: string | null
    categoryColor: string | null
    total: string
}

export interface RecentTransaction {
    id: string
    itemNo: string | null
    itemName: string | null
    description: string
    vendor: string | null
    categoryName: string | null
    categoryColor: string | null
    date: string
    amount: string
    stockQuantity: number
    status: string
}

export interface SpendingTrendItem {
    month: string
    monthNum: number
    total: string
}

// ─── Service ─────────────────────────────────────────────

export const dashboardService = {
    getSummary(period: string = 'month'): Promise<DashboardSummary> {
        return apiClient.get<DashboardSummary>(`/dashboard/summary?period=${period}`)
    },
}
