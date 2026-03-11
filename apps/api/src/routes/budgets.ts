import { Router } from 'express'
import { db } from '../db/index.js'
import { budgets, categories } from '../db/schema.js'
import {
    requireAuth,
    AuthenticatedRequest,
} from '../middleware/auth.js'
import { eq, and, desc, sql } from 'drizzle-orm'
import { z } from 'zod'

const router: Router = Router()

const createBudgetSchema = z.object({
    name: z.string().min(1),
    amount: z.number().positive(),
    date: z.string().transform((s) => new Date(s)),
    department: z.string().optional(),
    categoryId: z.string().uuid().optional().nullable(),
    notes: z.string().optional(),
})

const updateBudgetSchema = createBudgetSchema
    .partial()
    .extend({ spent: z.number().min(0).optional() })

// GET /api/budgets
router.get('/', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const department = req.query.department as string

        const conditions = [eq(budgets.userId, userId)]
        if (department && department !== 'all') {
            conditions.push(eq(budgets.department, department))
        }

        const data = await db
            .select({
                id: budgets.id,
                name: budgets.name,
                amount: budgets.amount,
                spent: budgets.spent,
                date: budgets.date,
                department: budgets.department,
                categoryId: budgets.categoryId,
                categoryName: categories.name,
                categoryColor: categories.color,
                notes: budgets.notes,
                createdAt: budgets.createdAt,
            })
            .from(budgets)
            .leftJoin(categories, eq(budgets.categoryId, categories.id))
            .where(and(...conditions))
            .orderBy(desc(budgets.createdAt))

        // Summary
        const [summary] = await db
            .select({
                totalAllocated: sql<string>`COALESCE(SUM(${budgets.amount}), 0)`,
                totalSpent: sql<string>`COALESCE(SUM(${budgets.spent}), 0)`,
            })
            .from(budgets)
            .where(eq(budgets.userId, userId))

        res.json({
            data,
            summary: {
                totalAllocated: parseFloat(summary.totalAllocated),
                totalSpent: parseFloat(summary.totalSpent),
                remaining:
                    parseFloat(summary.totalAllocated) -
                    parseFloat(summary.totalSpent),
            },
        })
    } catch (error) {
        console.error('List budgets error:', error)
        res.status(500).json({ error: 'Failed to fetch budgets' })
    }
})

// POST /api/budgets
router.post('/', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const body = createBudgetSchema.parse(req.body)

        const [budget] = await db
            .insert(budgets)
            .values({
                userId,
                name: body.name,
                amount: body.amount.toString(),
                date: body.date,
                department: body.department,
                categoryId: body.categoryId,
                notes: body.notes,
            })
            .returning()

        res.status(201).json(budget)
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: 'Validation failed', details: error.errors })
            return
        }
        console.error('Create budget error:', error)
        res.status(500).json({ error: 'Failed to create budget' })
    }
})

// PATCH /api/budgets/:id
router.patch('/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const body = updateBudgetSchema.parse(req.body)

        const updateData: Record<string, unknown> = { updatedAt: new Date() }
        if (body.name) updateData.name = body.name
        if (body.amount !== undefined) updateData.amount = body.amount.toString()
        if (body.spent !== undefined) updateData.spent = body.spent.toString()
        if (body.date) updateData.date = body.date
        if (body.department !== undefined) updateData.department = body.department
        if (body.categoryId !== undefined) updateData.categoryId = body.categoryId
        if (body.notes !== undefined) updateData.notes = body.notes

        const [budget] = await db
            .update(budgets)
            .set(updateData)
            .where(and(eq(budgets.id, req.params.id as string), eq(budgets.userId, userId)))
            .returning()

        if (!budget) {
            res.status(404).json({ error: 'Budget not found' })
            return
        }

        res.json(budget)
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: 'Validation failed', details: error.errors })
            return
        }
        console.error('Update budget error:', error)
        res.status(500).json({ error: 'Failed to update budget' })
    }
})

// DELETE /api/budgets/:id
router.delete('/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const [deleted] = await db
            .delete(budgets)
            .where(and(eq(budgets.id, req.params.id as string), eq(budgets.userId, userId)))
            .returning()

        if (!deleted) {
            res.status(404).json({ error: 'Budget not found' })
            return
        }

        res.json({ message: 'Budget deleted' })
    } catch (error) {
        console.error('Delete budget error:', error)
        res.status(500).json({ error: 'Failed to delete budget' })
    }
})

export default router
