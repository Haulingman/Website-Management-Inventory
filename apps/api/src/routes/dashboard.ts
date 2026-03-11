import { Router } from 'express'
import { db } from '../db/index.js'
import { transactions, budgets, categories } from '../db/schema.js'
import {
    requireAuth,
    AuthenticatedRequest,
} from '../middleware/auth.js'
import { eq, sql, and, gte, lte } from 'drizzle-orm'

const router: Router = Router()

// GET /api/dashboard/summary
router.get('/summary', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const period = (req.query.period as string) || 'month'

        // Determine date range and interval based on period
        let interval = '1 day'
        let format = 'Mon DD'
        let truncate = 'day'
        let startDate = new Date()

        if (period === 'day') {
            startDate.setDate(startDate.getDate() - 7) // Last 7 days
            interval = '1 day'
            format = 'Dy'
            truncate = 'day'
        } else if (period === 'month') {
            startDate.setMonth(startDate.getMonth() - 5) // Last 6 months (including current)
            interval = '1 month'
            format = 'Mon'
            truncate = 'month'
        } else if (period === 'year') {
            startDate.setFullYear(startDate.getFullYear() - 1) // Last 12 months
            interval = '1 month'
            format = 'Mon YY'
            truncate = 'month'
        }

        // Total transactions (items/SKU)
        const [totalTxResult] = await db
            .select({
                count: sql<number>`count(*)`,
            })
            .from(transactions)
            .where(eq(transactions.userId, userId))

        // Total current stock (aggregated quantity)
        const [totalStockResult] = await db
            .select({
                total: sql<string>`COALESCE(SUM(${transactions.stockQuantity}), 0)`,
            })
            .from(transactions)
            .where(eq(transactions.userId, userId))

        // Stock Status Counts
        const stockStatusCounts = await db
            .select({
                status: transactions.status,
                count: sql<number>`COUNT(*)`,
            })
            .from(transactions)
            .where(eq(transactions.userId, userId))
            .groupBy(transactions.status)

        const stats = {
            safe: 0,     // READY, SAFE
            warning: 0,  // LOW STOCK, QC
            critical: 0, // KRITIS, URGENT, KOSONG
            other: 0     // DEAD, STOP
        }

        stockStatusCounts.forEach(row => {
            if (['AVAILABLE / READY STOCK', 'STOK AMAN (SAFE)'].includes(row.status)) {
                stats.safe += Number(row.count)
            } else if (['WARNING: LOW STOCK', 'PROSES PENERIMAAN / QC'].includes(row.status)) {
                stats.warning += Number(row.count)
            } else if (['STOK KRITIS / PRIORITAS TINGGI', 'URGENT / HARUS SEGERA DI ORDER', 'OUT OF STOCK / KOSONG'].includes(row.status)) {
                stats.critical += Number(row.count)
            } else {
                stats.other += Number(row.count)
            }
        })

        // Demand Trend (Quantities purchased over time)
        // Using generate_series to ensure every interval is represented (fulfillment of "tabel barisan Tanggal")
        const demandTrend = await db.execute(sql`
            WITH date_series AS (
                SELECT generate_series(
                    ${startDate.toISOString()}::timestamp,
                    CURRENT_TIMESTAMP,
                    ${interval}::interval
                ) as bucket
            )
            SELECT 
                TO_CHAR(ds.bucket, ${format}) as label,
                COALESCE(SUM(t.stock_quantity), 0) as value,
                COALESCE(SUM(t.amount), 0) as amount
            FROM date_series ds
            LEFT JOIN ${transactions} t ON 
                DATE_TRUNC(${truncate}, t.date) = DATE_TRUNC(${truncate}, ds.bucket)
                AND t.user_id = ${userId}
            GROUP BY ds.bucket
            ORDER BY ds.bucket ASC
        `)

        // Recent transactions
        const recentTransactions = await db
            .select({
                id: transactions.id,
                itemNo: transactions.itemNo,
                itemName: transactions.itemName,
                description: transactions.description,
                vendor: transactions.vendor,
                categoryName: categories.name,
                categoryColor: categories.color,
                date: transactions.date,
                amount: transactions.amount,
                stockQuantity: transactions.stockQuantity,
                status: transactions.status,
            })
            .from(transactions)
            .leftJoin(categories, eq(transactions.categoryId, categories.id))
            .where(eq(transactions.userId, userId))
            .orderBy(sql`${transactions.date} DESC`)
            .limit(10)

        res.json({
            totalTransactions: Number(totalTxResult.count),
            totalStock: Number(totalStockResult.total),
            stockStats: stats,
            demandTrend: demandTrend.rows,
            recentTransactions,
        })
    } catch (error: any) {
        console.error('Dashboard summary error details:', error)
        res.status(500).json({
            error: 'Failed to fetch dashboard summary',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        })
    }
})

export default router
