import { Router } from 'express'
import { db } from '../db/index.js'
import { categories } from '../db/schema.js'
import {
    requireAuth,
    AuthenticatedRequest,
} from '../middleware/auth.js'
import { eq, and, desc } from 'drizzle-orm'
import { z } from 'zod'

const router: Router = Router()

const createCategorySchema = z.object({
    name: z.string().min(1),
    color: z.string().default('#6366f1'),
    icon: z.string().default('category'),
    type: z.enum(['expense', 'income']).default('expense'),
    budgetLimit: z.number().positive().optional().nullable(),
})

const updateCategorySchema = createCategorySchema.partial()

// GET /api/categories
router.get('/', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const type = req.query.type as string

        const conditions = [eq(categories.userId, userId)]
        if (type && type !== 'all') {
            conditions.push(eq(categories.type, type as 'expense' | 'income'))
        }

        const data = await db
            .select()
            .from(categories)
            .where(and(...conditions))
            .orderBy(desc(categories.createdAt))

        res.json({
            data,
            success: true
        })
    } catch (error) {
        console.error('List categories error:', error)
        res.status(500).json({ error: 'Failed to fetch categories' })
    }
})

// POST /api/categories
router.post('/', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const body = createCategorySchema.parse(req.body)

        const [category] = await db
            .insert(categories)
            .values({
                userId,
                name: body.name,
                color: body.color,
                icon: body.icon,
                type: body.type,
                budgetLimit: body.budgetLimit?.toString(),
            })
            .returning()

        res.status(201).json(category)
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: 'Validation failed', details: error.errors })
            return
        }
        console.error('Create category error:', error)
        res.status(500).json({ error: 'Failed to create category' })
    }
})

// PATCH /api/categories/:id
router.patch('/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const body = updateCategorySchema.parse(req.body)

        const updateData: Record<string, unknown> = {}
        if (body.name) updateData.name = body.name
        if (body.color) updateData.color = body.color
        if (body.icon) updateData.icon = body.icon
        if (body.type) updateData.type = body.type
        if (body.budgetLimit !== undefined)
            updateData.budgetLimit = body.budgetLimit?.toString() ?? null

        const [category] = await db
            .update(categories)
            .set(updateData)
            .where(
                and(eq(categories.id, req.params.id as string), eq(categories.userId, userId))
            )
            .returning()

        if (!category) {
            res.status(404).json({ error: 'Category not found' })
            return
        }

        res.json(category)
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: 'Validation failed', details: error.errors })
            return
        }
        console.error('Update category error:', error)
        res.status(500).json({ error: 'Failed to update category' })
    }
})

// DELETE /api/categories/:id
router.delete('/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const [deleted] = await db
            .delete(categories)
            .where(
                and(eq(categories.id, req.params.id as string), eq(categories.userId, userId))
            )
            .returning()

        if (!deleted) {
            res.status(404).json({ error: 'Category not found' })
            return
        }

        res.json({ message: 'Category deleted' })
    } catch (error) {
        console.error('Delete category error:', error)
        res.status(500).json({ error: 'Failed to delete category' })
    }
})

export default router
