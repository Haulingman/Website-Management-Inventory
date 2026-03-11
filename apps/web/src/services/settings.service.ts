import { apiClient } from '../lib/api-client'

// ─── Types ───────────────────────────────────────────────

export interface NotificationSettings {
    id: string
    userId: string
    emailNotifications: boolean
    budgetAlerts: boolean
    transactionAlerts: boolean
    weeklyReport: boolean
    monthlyReport: boolean
    createdAt: string
    updatedAt: string
}

export interface UserSettings {
    user: {
        id: string
        name: string
        email: string
        image?: string | null
        department?: string | null
        role?: string | null
    }
    notifications: NotificationSettings
}

export interface UpdateNotificationSettingsInput {
    emailNotifications?: boolean
    budgetAlerts?: boolean
    transactionAlerts?: boolean
    weeklyReport?: boolean
    monthlyReport?: boolean
}

// ─── Service ─────────────────────────────────────────────

export const settingsService = {
    get(): Promise<UserSettings> {
        return apiClient.get<UserSettings>('/settings')
    },

    updateNotifications(data: UpdateNotificationSettingsInput): Promise<NotificationSettings> {
        return apiClient.patch<NotificationSettings>('/settings', { body: data })
    },
}
