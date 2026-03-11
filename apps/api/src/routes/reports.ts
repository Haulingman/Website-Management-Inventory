import { Router } from 'express'
import { db } from '../db/index.js'
import { transactions, budgets, categories } from '../db/schema.js'
import {
    requireAuth,
    AuthenticatedRequest,
} from '../middleware/auth.js'
import { eq, sql, and, gte, lte, desc } from 'drizzle-orm'

const router: Router = Router()

// GET /api/reports/summary
router.get('/summary', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const now = new Date()
        const year = parseInt(req.query.year as string) || now.getFullYear()

        // Total transactions
        const [totalTxResult] = await db
            .select({
                count: sql<number>`count(*)`,
            })
            .from(transactions)
            .where(eq(transactions.userId, userId))

        // Monthly spending for the year
        const monthlySpending = await db
            .select({
                month: sql<number>`EXTRACT(MONTH FROM ${transactions.date})`,
                monthLabel: sql<string>`TO_CHAR(${transactions.date}, 'Mon')`,
                total: sql<string>`SUM(${transactions.amount})`,
                count: sql<number>`COUNT(*)`,
            })
            .from(transactions)
            .where(
                and(
                    eq(transactions.userId, userId),
                    gte(transactions.date, new Date(year, 0, 1)),
                    lte(transactions.date, new Date(year, 11, 31, 23, 59, 59))
                )
            )
            .groupBy(
                sql`EXTRACT(MONTH FROM ${transactions.date})`,
                sql`TO_CHAR(${transactions.date}, 'Mon')`
            )
            .orderBy(sql`EXTRACT(MONTH FROM ${transactions.date})`)

        // Department breakdown
        const departmentBreakdown = await db
            .select({
                department: transactions.department,
                total: sql<string>`SUM(${transactions.amount})`,
                count: sql<number>`COUNT(*)`,
            })
            .from(transactions)
            .where(
                and(
                    eq(transactions.userId, userId),
                    gte(transactions.date, new Date(year, 0, 1)),
                    lte(transactions.date, new Date(year, 11, 31, 23, 59, 59))
                )
            )
            .groupBy(transactions.department)

        // Category breakdown
        const categoryBreakdown = await db
            .select({
                categoryName: categories.name,
                categoryColor: categories.color,
                total: sql<string>`SUM(${transactions.amount})`,
                count: sql<number>`COUNT(*)`,
            })
            .from(transactions)
            .leftJoin(categories, eq(transactions.categoryId, categories.id))
            .where(
                and(
                    eq(transactions.userId, userId),
                    gte(transactions.date, new Date(year, 0, 1)),
                    lte(transactions.date, new Date(year, 11, 31, 23, 59, 59))
                )
            )
            .groupBy(categories.name, categories.color)

        // Budget vs actual by department
        const budgetVsActual = await db
            .select({
                department: budgets.department,
                budgeted: sql<string>`SUM(${budgets.amount})`,
                spent: sql<string>`SUM(${budgets.spent})`,
            })
            .from(budgets)
            .where(eq(budgets.userId, userId))
            .groupBy(budgets.department)

        // Status distribution
        const statusDistribution = await db
            .select({
                status: transactions.status,
                count: sql<number>`COUNT(*)`,
                total: sql<string>`SUM(${transactions.amount})`,
            })
            .from(transactions)
            .where(
                and(
                    eq(transactions.userId, userId),
                    gte(transactions.date, new Date(year, 0, 1)),
                    lte(transactions.date, new Date(year, 11, 31, 23, 59, 59))
                )
            )
            .groupBy(transactions.status)

        // Top vendors
        const topVendors = await db
            .select({
                vendor: transactions.vendor,
                count: sql<number>`COUNT(*)`,
                total: sql<string>`SUM(${transactions.amount})`,
            })
            .from(transactions)
            .where(
                and(
                    eq(transactions.userId, userId),
                    sql`${transactions.vendor} IS NOT NULL`
                )
            )
            .groupBy(transactions.vendor)
            .orderBy(desc(sql`COUNT(*)`))
            .limit(5)

        res.json({
            year,
            totalTransactions: Number(totalTxResult?.count || 0),
            monthlySpending,
            departmentBreakdown,
            categoryBreakdown,
            budgetVsActual,
            statusDistribution,
            topVendors,
        })
    } catch (error) {
        console.error('Reports summary error:', error)
        res.status(500).json({ error: 'Failed to fetch reports' })
    }
})

export default router
