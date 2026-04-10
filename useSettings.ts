import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    settingsService,
    UserSettings,
    UpdateNotificationSettingsInput,
} from '../services/settings.service'

export const settingsKeys = {
    all: ['settings'] as const,
    detail: () => [...settingsKeys.all, 'detail'] as const,
}

export function useSettings() {
    return useQuery<UserSettings>({
        queryKey: settingsKeys.detail(),
        queryFn: () => settingsService.get(),
    })
}

export function useUpdateNotificationSettings() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: UpdateNotificationSettingsInput) =>
            settingsService.updateNotifications(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: settingsKeys.detail() })
        },
    })
}
