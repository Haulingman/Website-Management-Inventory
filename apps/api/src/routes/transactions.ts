import { Router } from 'express'
import { db } from '../db/index.js'
import { transactions, categories } from '../db/schema.js'
import {
    requireAuth,
    AuthenticatedRequest,
} from '../middleware/auth.js'
import { eq, sql, and, ilike, desc } from 'drizzle-orm'
import { z } from 'zod'

const router: Router = Router()

const createTransactionSchema = z.object({
    itemNo: z.string().optional().nullable(),
    itemName: z.string().optional().nullable(),
    date: z.string().optional().nullable(),
    description: z.string().min(1, "Description is required"),
    vendor: z.string().optional().nullable(),
    categoryId: z.string().uuid().optional().nullable(),
    department: z.string().optional().nullable(),
    amount: z.number().default(0),
    stockQuantity: z.number().int().default(0),
    status: z.enum([
        'STOP / NON-AKTIF',
        'URGENT / HARUS SEGERA DI ORDER',
        'STOK KRITIS / PRIORITAS TINGGI',
        'DALAM PROSES PEMESANAN (PO)',
        'DALAM PENGIRIMAN (IN TRANSIT)',
        'PROSES PENERIMAAN / QC',
        'AVAILABLE / READY STOCK',
        'STOK AMAN (SAFE)',
        'WARNING: LOW STOCK',
        'OUT OF STOCK / KOSONG',
        'DEAD STOCK / BARANG MATI'
    ]).default('AVAILABLE / READY STOCK'),
    notes: z.string().optional().nullable(),
    receiptUrl: z.string().optional().nullable(),
})

const updateTransactionSchema = createTransactionSchema.partial()

// GET /api/transactions
router.get('/', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const page = parseInt(req.query.page as string) || 1
        const limit = parseInt(req.query.limit as string) || 10
        const search = req.query.search as string
        const status = req.query.status as string
        const department = req.query.department as string
        const categoryId = req.query.categoryId as string
        const offset = (page - 1) * limit

        const conditions = [eq(transactions.userId, userId)]

        if (search) {
            conditions.push(
                sql`(${ilike(transactions.itemNo, `%${search}%`)} OR ${ilike(transactions.itemName, `%${search}%`)} OR ${ilike(transactions.description, `%${search}%`)} OR ${ilike(transactions.vendor, `%${search}%`)})`
            )
        }
        if (status && status !== 'all') {
            conditions.push(eq(transactions.status, status as any))
        }
        if (department && department !== 'all') {
            conditions.push(eq(transactions.department, department))
        }
        if (categoryId && categoryId !== 'all') {
            conditions.push(eq(transactions.categoryId, categoryId))
        }

        const whereClause = and(...conditions)

        const data = await db
            .select({
                id: transactions.id,
                date: transactions.date,
                description: transactions.description,
                vendor: transactions.vendor,
                categoryId: transactions.categoryId,
                categoryName: categories.name,
                categoryColor: categories.color,
                department: transactions.department,
                amount: transactions.amount,
                status: transactions.status,
                notes: transactions.notes,
                receiptUrl: transactions.receiptUrl,
                itemNo: transactions.itemNo,
                itemName: transactions.itemName,
                stockQuantity: transactions.stockQuantity,
                createdAt: transactions.createdAt,
            })
            .from(transactions)
            .leftJoin(categories, eq(transactions.categoryId, categories.id))
            .where(whereClause)
            .orderBy(desc(transactions.date))
            .limit(limit)
            .offset(offset)

        const [countResult] = await db
            .select({ count: sql<number>`COUNT(*)` })
            .from(transactions)
            .where(whereClause)

        res.json({
            data,
            pagination: {
                page,
                limit,
                total: Number(countResult.count),
                totalPages: Math.ceil(Number(countResult.count) / limit),
            },
        })
    } catch (error) {
        console.error('List transactions error:', error)
        res.status(500).json({ error: 'Failed to fetch transactions' })
    }
})

// GET /api/transactions/:id
router.get('/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const [transaction] = await db
            .select()
            .from(transactions)
            .where(
                and(eq(transactions.id, req.params.id as string), eq(transactions.userId, userId))
            )

        if (!transaction) {
            res.status(404).json({ error: 'Transaction not found' })
            return
        }

        res.json(transaction)
    } catch (error) {
        console.error('Get transaction error:', error)
        res.status(500).json({ error: 'Failed to fetch transaction' })
    }
})

// POST /api/transactions
router.post('/', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const body = createTransactionSchema.parse(req.body)

        const [transaction] = await db
            .insert(transactions)
            .values({
                userId,
                itemNo: body.itemNo,
                itemName: body.itemName,
                date: body.date ? new Date(body.date) : new Date(),
                description: body.description,
                vendor: body.vendor,
                categoryId: body.categoryId,
                department: body.department,
                amount: body.amount.toString(),
                stockQuantity: body.stockQuantity,
                status: body.status,
                notes: body.notes,
                receiptUrl: body.receiptUrl,
            })
            .returning()

        res.status(201).json(transaction)
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: 'Validation failed', details: error.errors })
            return
        }
        console.error('Create transaction error:', error)
        res.status(500).json({ error: 'Failed to create transaction' })
    }
})

// PATCH /api/transactions/:id
router.patch('/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const body = updateTransactionSchema.parse(req.body)

        const updateData: Record<string, unknown> = { updatedAt: new Date() }
        if (body.itemNo !== undefined) updateData.itemNo = body.itemNo
        if (body.itemName !== undefined) updateData.itemName = body.itemName
        if (body.date) updateData.date = new Date(body.date)
        if (body.description) updateData.description = body.description
        if (body.vendor !== undefined) updateData.vendor = body.vendor
        if (body.categoryId !== undefined) updateData.categoryId = body.categoryId
        if (body.department !== undefined) updateData.department = body.department
        if (body.amount !== undefined) updateData.amount = body.amount.toString()
        if (body.stockQuantity !== undefined) updateData.stockQuantity = body.stockQuantity
        if (body.status) updateData.status = body.status
        if (body.notes !== undefined) updateData.notes = body.notes
        if (body.receiptUrl !== undefined) updateData.receiptUrl = body.receiptUrl

        const [transaction] = await db
            .update(transactions)
            .set(updateData)
            .where(
                and(eq(transactions.id, req.params.id as string), eq(transactions.userId, userId))
            )
            .returning()

        if (!transaction) {
            res.status(404).json({ error: 'Transaction not found' })
            return
        }

        res.json(transaction)
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: 'Validation failed', details: error.errors })
            return
        }
        console.error('Update transaction error:', error)
        res.status(500).json({ error: 'Failed to update transaction' })
    }
})

// DELETE /api/transactions/:id
router.delete('/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const [deleted] = await db
            .delete(transactions)
            .where(
                and(eq(transactions.id, req.params.id as string), eq(transactions.userId, userId))
            )
            .returning()

        if (!deleted) {
            res.status(404).json({ error: 'Transaction not found' })
            return
        }

        res.json({ message: 'Transaction deleted' })
    } catch (error) {
        console.error('Delete transaction error:', error)
        res.status(500).json({ error: 'Failed to delete transaction' })
    }
})

export default router
