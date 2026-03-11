import { apiClient } from '../lib/api-client'

// ─── Types ───────────────────────────────────────────────

export interface MonthlySpending {
    month: number
    monthLabel: string
    total: string
    count: number
}

export interface DepartmentBreakdown {
    department: string | null
    total: string
    count: number
}

export interface CategoryBreakdown {
    categoryName: string | null
    categoryColor: string | null
    total: string
    count: number
}

export interface BudgetVsActual {
    department: string | null
    budgeted: string
    spent: string
}

export interface StatusDistribution {
    status: string
    count: number
    total: string
}

export interface VendorBreakdown {
    vendor: string | null
    count: number
    total: string
}

export interface ReportSummary {
    year: number
    totalTransactions: number
    monthlySpending: MonthlySpending[]
    departmentBreakdown: DepartmentBreakdown[]
    categoryBreakdown: CategoryBreakdown[]
    budgetVsActual: BudgetVsActual[]
    statusDistribution: StatusDistribution[]
    topVendors: VendorBreakdown[]
}

export interface ReportFilters {
    year?: number
}

// ─── Service ─────────────────────────────────────────────

export const reportService = {
    getSummary(filters?: ReportFilters): Promise<ReportSummary> {
        return apiClient.get<ReportSummary>('/reports/summary', {
            params: filters as Record<string, string | number | undefined>,
        })
    },
}
