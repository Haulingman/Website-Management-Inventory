import { Router } from 'express'
import { db } from '../db/index.js'
import { notificationSettings } from '../db/schema.js'
import {
    requireAuth,
    AuthenticatedRequest,
} from '../middleware/auth.js'
import { eq } from 'drizzle-orm'
import { z } from 'zod'

const router: Router = Router()

const updateSettingsSchema = z.object({
    emailNotifications: z.boolean().optional(),
    budgetAlerts: z.boolean().optional(),
    transactionAlerts: z.boolean().optional(),
    weeklyReport: z.boolean().optional(),
    monthlyReport: z.boolean().optional(),
})

// GET /api/settings
router.get('/', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id

        let [settings] = await db
            .select()
            .from(notificationSettings)
            .where(eq(notificationSettings.userId, userId))

        // Create defaults if not exists
        if (!settings) {
            ;[settings] = await db
                .insert(notificationSettings)
                .values({ userId })
                .returning()
        }

        res.json({
            user: req.user,
            notifications: settings,
        })
    } catch (error) {
        console.error('Get settings error:', error)
        res.status(500).json({ error: 'Failed to fetch settings' })
    }
})

// PATCH /api/settings
router.patch('/', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const userId = req.user!.id
        const body = updateSettingsSchema.parse(req.body)

        // Upsert notification settings
        const existing = await db
            .select()
            .from(notificationSettings)
            .where(eq(notificationSettings.userId, userId))

        let settings
        if (existing.length === 0) {
            ;[settings] = await db
                .insert(notificationSettings)
                .values({ userId, ...body })
                .returning()
        } else {
            ;[settings] = await db
                .update(notificationSettings)
                .set({ ...body, updatedAt: new Date() })
                .where(eq(notificationSettings.userId, userId))
                .returning()
        }

        res.json(settings)
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: 'Validation failed', details: error.errors })
            return
        }
        console.error('Update settings error:', error)
        res.status(500).json({ error: 'Failed to update settings' })
    }
})

export default router
