import {
    pgTable,
    text,
    timestamp,
    boolean,
    integer,
    numeric,
    uuid,
} from 'drizzle-orm/pg-core'

// ─── Better Auth Tables ─────────────────────────────────

export const user = pgTable('user', {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    emailVerified: boolean('email_verified').notNull().default(false),
    image: text('image'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    department: text('department'),
    role: text('role').default('user'),
})

export const session = pgTable('session', {
    id: text('id').primaryKey(),
    expiresAt: timestamp('expires_at').notNull(),
    token: text('token').notNull().unique(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    ipAddress: text('ip_address'),
    userAgent: text('user_agent'),
    userId: text('user_id')
        .notNull()
        .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
    id: text('id').primaryKey(),
    accountId: text('account_id').notNull(),
    providerId: text('provider_id').notNull(),
    userId: text('user_id')
        .notNull()
        .references(() => user.id, { onDelete: 'cascade' }),
    accessToken: text('access_token'),
    refreshToken: text('refresh_token'),
    idToken: text('id_token'),
    accessTokenExpiresAt: timestamp('access_token_expires_at'),
    refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
    scope: text('scope'),
    password: text('password'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
    id: text('id').primaryKey(),
    identifier: text('identifier').notNull(),
    value: text('value').notNull(),
    expiresAt: timestamp('expires_at').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
})

// ─── Application Tables ─────────────────────────────────

export const transactions = pgTable('transactions', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id')
        .notNull()
        .references(() => user.id, { onDelete: 'cascade' }),
    itemNo: text('item_no'),
    itemName: text('item_name'),
    date: timestamp('date').notNull().defaultNow(),
    description: text('description').notNull(),
    vendor: text('vendor'),
    categoryId: uuid('category_id').references(() => categories.id, {
        onDelete: 'set null',
    }),
    department: text('department'),
    amount: numeric('amount', { precision: 15, scale: 2 }).notNull().default('0'),
    stockQuantity: integer('stock_quantity').notNull().default(0),
    status: text('status', {
        enum: [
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
        ],
    })
        .notNull()
        .default('AVAILABLE / READY STOCK'),
    notes: text('notes'),
    receiptUrl: text('receipt_url'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

export const budgets = pgTable('budgets', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id')
        .notNull()
        .references(() => user.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    amount: numeric('amount', { precision: 15, scale: 2 }).notNull(),
    spent: numeric('spent', { precision: 15, scale: 2 }).notNull().default('0'),
    date: timestamp('date').notNull(),
    department: text('department'),
    categoryId: uuid('category_id').references(() => categories.id, {
        onDelete: 'set null',
    }),
    notes: text('notes'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

export const categories = pgTable('categories', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id')
        .notNull()
        .references(() => user.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    color: text('color').notNull().default('#6366f1'),
    icon: text('icon').default('category'),
    type: text('type', {
        enum: ['expense', 'income'],
    })
        .notNull()
        .default('expense'),
    budgetLimit: numeric('budget_limit', { precision: 15, scale: 2 }),
    createdAt: timestamp('created_at').notNull().defaultNow(),
})

export const notificationSettings = pgTable('notification_settings', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id')
        .notNull()
        .unique()
        .references(() => user.id, { onDelete: 'cascade' }),
    emailNotifications: boolean('email_notifications').notNull().default(true),
    budgetAlerts: boolean('budget_alerts').notNull().default(true),
    transactionAlerts: boolean('transaction_alerts').notNull().default(true),
    weeklyReport: boolean('weekly_report').notNull().default(false),
    monthlyReport: boolean('monthly_report').notNull().default(true),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// ─── Type Exports ────────────────────────────────────────

export type User = typeof user.$inferSelect
export type Transaction = typeof transactions.$inferSelect
export type NewTransaction = typeof transactions.$inferInsert
export type Budget = typeof budgets.$inferSelect
export type NewBudget = typeof budgets.$inferInsert
export type Category = typeof categories.$inferSelect
export type NewCategory = typeof categories.$inferInsert
export type NotificationSettings = typeof notificationSettings.$inferSelect
