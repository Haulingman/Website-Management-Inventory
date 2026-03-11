# Backend API & Database Schema Plan
## Budgeting AI Application

**Tech Stack:**
- **Backend Framework:** Express.js
- **ORM:** DrizzleORM
- **Database:** PostgreSQL
- **Authentication:** Better Auth
- **Architecture:** Service-based with route separation

---

## 📁 Project Structure

```
apps/
└── api/                              # Backend Express.js application
    ├── src/
    │   ├── index.ts                  # App entry point
    │   ├── config/
    │   │   ├── database.ts           # Database connection config
    │   │   ├── auth.ts               # Better Auth configuration
    │   │   └── env.ts                # Environment variables
    │   │
    │   ├── db/
    │   │   ├── schema/               # DrizzleORM schemas
    │   │   │   ├── index.ts          # Schema exports
    │   │   │   ├── users.ts          # Users & auth tables
    │   │   │   ├── organizations.ts  # Organizations/Companies
    │   │   │   ├── departments.ts    # Departments
    │   │   │   ├── categories.ts     # Budget categories
    │   │   │   ├── budgets.ts        # Budget allocations
    │   │   │   ├── transactions.ts   # Transactions
    │   │   │   ├── vendors.ts        # Vendors
    │   │   │   └── notifications.ts  # Notification settings
    │   │   │
    │   │   ├── migrations/           # Database migrations
    │   │   └── seed.ts               # Database seeding
    │   │
    │   ├── routes/                   # API routes
    │   │   ├── index.ts              # Route aggregator
    │   │   ├── auth.routes.ts        # Authentication routes
    │   │   ├── users.routes.ts       # User management routes
    │   │   ├── organizations.routes.ts
    │   │   ├── departments.routes.ts
    │   │   ├── categories.routes.ts
    │   │   ├── budgets.routes.ts
    │   │   ├── transactions.routes.ts
    │   │   ├── vendors.routes.ts
    │   │   ├── reports.routes.ts
    │   │   ├── dashboard.routes.ts
    │   │   └── notifications.routes.ts
    │   │
    │   ├── services/                 # Business logic
    │   │   ├── auth.service.ts
    │   │   ├── users.service.ts
    │   │   ├── organizations.service.ts
    │   │   ├── departments.service.ts
    │   │   ├── categories.service.ts
    │   │   ├── budgets.service.ts
    │   │   ├── transactions.service.ts
    │   │   ├── vendors.service.ts
    │   │   ├── reports.service.ts
    │   │   ├── dashboard.service.ts
    │   │   ├── notifications.service.ts
    │   │   └── ai.service.ts         # AI-powered features (OCR, predictions)
    │   │
    │   ├── middleware/
    │   │   ├── auth.middleware.ts    # Authentication middleware
    │   │   ├── rbac.middleware.ts    # Role-based access control
    │   │   ├── validation.middleware.ts
    │   │   └── error.middleware.ts
    │   │
    │   ├── utils/
    │   │   ├── helpers.ts
    │   │   └── validators.ts
    │   │
    │   └── types/
    │       └── index.ts              # TypeScript types
    │
    ├── drizzle.config.ts
    ├── package.json
    └── tsconfig.json
```

---

## 🗃️ Database Schema

### 1. Organizations Table
Multi-tenant support for different companies using the platform.

```typescript
// db/schema/organizations.ts
import { pgTable, uuid, varchar, timestamp, text, boolean } from 'drizzle-orm/pg-core';

export const organizations = pgTable('organizations', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 100 }).unique().notNull(),
  logo: text('logo'),                           // Logo URL
  fiscalYearStart: varchar('fiscal_year_start', { length: 5 }).default('01-01'), // MM-DD
  currency: varchar('currency', { length: 3 }).default('IDR'),
  timezone: varchar('timezone', { length: 50 }).default('Asia/Jakarta'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

### 2. Users Table (Better Auth Integration)
Better Auth will handle core auth tables. This extends with app-specific fields.

```typescript
// db/schema/users.ts
import { pgTable, uuid, varchar, timestamp, text, boolean } from 'drizzle-orm/pg-core';
import { organizations } from './organizations';

// Better Auth will create: user, session, account, verification tables
// We extend with organization-specific user data

export const userProfiles = pgTable('user_profiles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  organizationId: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }),
  jobTitle: varchar('job_title', { length: 100 }),
  department: varchar('department', { length: 100 }),
  phone: varchar('phone', { length: 20 }),
  avatarUrl: text('avatar_url'),
  isActive: boolean('is_active').default(true),
  lastLoginAt: timestamp('last_login_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Role-based access within organization
export const userRoles = pgTable('user_roles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  organizationId: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }),
  role: varchar('role', { length: 50 }).notNull(), // 'admin', 'finance', 'staff'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Session tracking for security page
export const userSessions = pgTable('user_sessions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  deviceType: varchar('device_type', { length: 50 }),  // 'desktop', 'mobile', 'tablet'
  deviceName: varchar('device_name', { length: 100 }),
  browser: varchar('browser', { length: 100 }),
  os: varchar('os', { length: 100 }),
  ipAddress: varchar('ip_address', { length: 45 }),
  location: varchar('location', { length: 255 }),
  isActive: boolean('is_active').default(true),
  lastActiveAt: timestamp('last_active_at').defaultNow(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
```

### 3. Departments Table

```typescript
// db/schema/departments.ts
import { pgTable, uuid, varchar, timestamp, text, boolean, decimal } from 'drizzle-orm/pg-core';
import { organizations } from './organizations';

export const departments = pgTable('departments', {
  id: uuid('id').defaultRandom().primaryKey(),
  organizationId: uuid('organization_id').notNull().references(() => organizations.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  icon: varchar('icon', { length: 50 }),          // Material icon name
  color: varchar('color', { length: 7 }),         // Hex color code
  managerId: text('manager_id').references(() => user.id),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

### 4. Categories Table

```typescript
// db/schema/categories.ts
import { pgTable, uuid, varchar, timestamp, text, boolean, integer } from 'drizzle-orm/pg-core';
import { organizations } from './organizations';

export const categories = pgTable('categories', {
  id: uuid('id').defaultRandom().primaryKey(),
  organizationId: uuid('organization_id').notNull().references(() => organizations.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  icon: varchar('icon', { length: 50 }),          // Material icon name
  color: varchar('color', { length: 7 }),         // Hex color code
  type: varchar('type', { length: 50 }),          // 'essential', 'operational', 'variable', etc.
  parentId: uuid('parent_id').references(() => categories.id), // For sub-categories
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

### 5. Budgets Table

```typescript
// db/schema/budgets.ts
import { pgTable, uuid, varchar, timestamp, text, boolean, decimal, date, integer } from 'drizzle-orm/pg-core';
import { organizations } from './organizations';
import { departments } from './departments';
import { categories } from './categories';

export const budgets = pgTable('budgets', {
  id: uuid('id').defaultRandom().primaryKey(),
  organizationId: uuid('organization_id').notNull().references(() => organizations.id, { onDelete: 'cascade' }),
  departmentId: uuid('department_id').references(() => departments.id, { onDelete: 'set null' }),
  categoryId: uuid('category_id').references(() => categories.id, { onDelete: 'set null' }),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  allocatedAmount: decimal('allocated_amount', { precision: 15, scale: 2 }).notNull(),
  fiscalYear: integer('fiscal_year').notNull(),
  fiscalQuarter: integer('fiscal_quarter'),       // 1-4, null for yearly budgets
  fiscalMonth: integer('fiscal_month'),           // 1-12, null for quarterly/yearly
  startDate: date('start_date').notNull(),
  endDate: date('end_date').notNull(),
  status: varchar('status', { length: 20 }).default('active'), // 'active', 'closed', 'draft'
  createdById: text('created_by_id').references(() => user.id),
  approvedById: text('approved_by_id').references(() => user.id),
  approvedAt: timestamp('approved_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Budget history for tracking changes
export const budgetHistory = pgTable('budget_history', {
  id: uuid('id').defaultRandom().primaryKey(),
  budgetId: uuid('budget_id').notNull().references(() => budgets.id, { onDelete: 'cascade' }),
  previousAmount: decimal('previous_amount', { precision: 15, scale: 2 }).notNull(),
  newAmount: decimal('new_amount', { precision: 15, scale: 2 }).notNull(),
  reason: text('reason'),
  changedById: text('changed_by_id').references(() => user.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
```

### 6. Vendors Table

```typescript
// db/schema/vendors.ts
import { pgTable, uuid, varchar, timestamp, text, boolean, decimal } from 'drizzle-orm/pg-core';
import { organizations } from './organizations';
import { categories } from './categories';

export const vendors = pgTable('vendors', {
  id: uuid('id').defaultRandom().primaryKey(),
  organizationId: uuid('organization_id').notNull().references(() => organizations.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  category: varchar('category', { length: 100 }),  // Primary service category
  contactEmail: varchar('contact_email', { length: 255 }),
  contactPhone: varchar('contact_phone', { length: 20 }),
  address: text('address'),
  website: varchar('website', { length: 255 }),
  taxId: varchar('tax_id', { length: 50 }),       // NPWP for Indonesia
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

### 7. Transactions Table

```typescript
// db/schema/transactions.ts
import { pgTable, uuid, varchar, timestamp, text, boolean, decimal, date, jsonb } from 'drizzle-orm/pg-core';
import { organizations } from './organizations';
import { departments } from './departments';
import { categories } from './categories';
import { budgets } from './budgets';
import { vendors } from './vendors';

export const transactions = pgTable('transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  organizationId: uuid('organization_id').notNull().references(() => organizations.id, { onDelete: 'cascade' }),
  budgetId: uuid('budget_id').references(() => budgets.id, { onDelete: 'set null' }),
  departmentId: uuid('department_id').references(() => departments.id, { onDelete: 'set null' }),
  categoryId: uuid('category_id').references(() => categories.id, { onDelete: 'set null' }),
  vendorId: uuid('vendor_id').references(() => vendors.id, { onDelete: 'set null' }),
  
  transactionNumber: varchar('transaction_number', { length: 50 }).unique().notNull(), // TXN-XXXX
  type: varchar('type', { length: 20 }).notNull(), // 'expense', 'income', 'transfer'
  description: varchar('description', { length: 500 }).notNull(),
  amount: decimal('amount', { precision: 15, scale: 2 }).notNull(),
  date: date('date').notNull(),
  
  status: varchar('status', { length: 20 }).default('pending'), // 'pending', 'approved', 'rejected', 'completed'
  
  // Receipt/Invoice
  receiptUrl: text('receipt_url'),               // Uploaded receipt file URL
  receiptFilename: varchar('receipt_filename', { length: 255 }),
  
  // AI-extracted data
  aiExtracted: boolean('ai_extracted').default(false),
  aiConfidence: decimal('ai_confidence', { precision: 3, scale: 2 }), // 0.00-1.00
  aiMetadata: jsonb('ai_metadata'),              // Store OCR results, etc.
  
  notes: text('notes'),
  
  // Audit trail
  createdById: text('created_by_id').references(() => user.id),
  approvedById: text('approved_by_id').references(() => user.id),
  approvedAt: timestamp('approved_at'),
  rejectedById: text('rejected_by_id').references(() => user.id),
  rejectedAt: timestamp('rejected_at'),
  rejectionReason: text('rejection_reason'),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Transaction attachments for multiple files
export const transactionAttachments = pgTable('transaction_attachments', {
  id: uuid('id').defaultRandom().primaryKey(),
  transactionId: uuid('transaction_id').notNull().references(() => transactions.id, { onDelete: 'cascade' }),
  fileUrl: text('file_url').notNull(),
  filename: varchar('filename', { length: 255 }).notNull(),
  fileType: varchar('file_type', { length: 50 }),
  fileSize: integer('file_size'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
```

### 8. Notification Settings Table

```typescript
// db/schema/notifications.ts
import { pgTable, uuid, timestamp, boolean, text, jsonb } from 'drizzle-orm/pg-core';

export const notificationSettings = pgTable('notification_settings', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  
  // Email notifications
  emailBudgetAlerts: boolean('email_budget_alerts').default(true),
  emailTransactionUpdates: boolean('email_transaction_updates').default(true),
  emailWeeklyReports: boolean('email_weekly_reports').default(true),
  emailMonthlyReports: boolean('email_monthly_reports').default(true),
  
  // Push notifications
  pushBudgetAlerts: boolean('push_budget_alerts').default(true),
  pushTransactionUpdates: boolean('push_transaction_updates').default(true),
  pushApprovalRequests: boolean('push_approval_requests').default(true),
  
  // In-app notifications
  inAppBudgetAlerts: boolean('in_app_budget_alerts').default(true),
  inAppTransactionUpdates: boolean('in_app_transaction_updates').default(true),
  
  // Thresholds
  budgetAlertThreshold: decimal('budget_alert_threshold', { precision: 5, scale: 2 }).default('80.00'), // Percentage
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Notifications queue
export const notifications = pgTable('notifications', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  type: varchar('type', { length: 50 }).notNull(), // 'budget_alert', 'transaction', 'approval', etc.
  title: varchar('title', { length: 255 }).notNull(),
  message: text('message').notNull(),
  data: jsonb('data'),                           // Additional context
  isRead: boolean('is_read').default(false),
  readAt: timestamp('read_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
```

---

## 🔌 API Routes

### Authentication Routes (`/api/auth`)
*Handled by Better Auth*

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/sign-up` | Register new user |
| POST | `/api/auth/sign-in/email` | Email/password login |
| POST | `/api/auth/sign-in/social` | OAuth login (Google, Microsoft) |
| POST | `/api/auth/sign-out` | Sign out user |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password |
| GET | `/api/auth/session` | Get current session |
| POST | `/api/auth/two-factor/enable` | Enable 2FA |
| POST | `/api/auth/two-factor/verify` | Verify 2FA code |

---

### Users Routes (`/api/users`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/users/me` | Get current user profile | All |
| PUT | `/api/users/me` | Update current user profile | All |
| PUT | `/api/users/me/avatar` | Update profile picture | All |
| PUT | `/api/users/me/password` | Change password | All |
| GET | `/api/users/me/sessions` | Get active sessions | All |
| DELETE | `/api/users/me/sessions/:id` | Revoke specific session | All |
| DELETE | `/api/users/me/sessions` | Revoke all sessions | All |
| GET | `/api/users` | List all users (team) | Admin |
| POST | `/api/users/invite` | Invite new team member | Admin |
| PUT | `/api/users/:id/role` | Update user role | Admin |
| DELETE | `/api/users/:id` | Remove team member | Admin |

---

### Organizations Routes (`/api/organizations`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/organizations/current` | Get current organization | All |
| PUT | `/api/organizations/current` | Update organization settings | Admin |

---

### Departments Routes (`/api/departments`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/departments` | List all departments | All |
| GET | `/api/departments/:id` | Get department details | All |
| POST | `/api/departments` | Create new department | Admin |
| PUT | `/api/departments/:id` | Update department | Admin |
| DELETE | `/api/departments/:id` | Delete department | Admin |
| GET | `/api/departments/:id/budgets` | Get department budgets | All |
| GET | `/api/departments/:id/transactions` | Get department transactions | All |
| GET | `/api/departments/:id/stats` | Get department statistics | All |

---

### Categories Routes (`/api/categories`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/categories` | List all categories | All |
| GET | `/api/categories/:id` | Get category details | All |
| POST | `/api/categories` | Create new category | Admin |
| PUT | `/api/categories/:id` | Update category | Admin |
| DELETE | `/api/categories/:id` | Delete category | Admin |
| GET | `/api/categories/:id/usage` | Get category usage stats | All |

---

### Budgets Routes (`/api/budgets`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/budgets` | List budgets with filters | All |
| GET | `/api/budgets/:id` | Get budget details | All |
| POST | `/api/budgets` | Create new budget | Finance/Admin |
| PUT | `/api/budgets/:id` | Update budget | Finance/Admin |
| DELETE | `/api/budgets/:id` | Delete budget | Admin |
| GET | `/api/budgets/:id/transactions` | Get budget transactions | All |
| GET | `/api/budgets/:id/history` | Get budget change history | Finance/Admin |
| POST | `/api/budgets/:id/approve` | Approve budget | Admin |
| GET | `/api/budgets/summary` | Get budgets summary | All |
| GET | `/api/budgets/comparison` | Compare budgets (month-to-month) | All |

Query Parameters:
- `departmentId` - Filter by department
- `categoryId` - Filter by category
- `fiscalYear` - Filter by fiscal year
- `fiscalQuarter` - Filter by quarter
- `status` - Filter by status (active, closed, draft)

---

### Transactions Routes (`/api/transactions`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/transactions` | List transactions with filters | All |
| GET | `/api/transactions/:id` | Get transaction details | All |
| POST | `/api/transactions` | Create new transaction | All |
| PUT | `/api/transactions/:id` | Update transaction | Staff (own), Finance/Admin (all) |
| DELETE | `/api/transactions/:id` | Delete transaction | Admin |
| POST | `/api/transactions/:id/approve` | Approve transaction | Finance/Admin |
| POST | `/api/transactions/:id/reject` | Reject transaction | Finance/Admin |
| POST | `/api/transactions/:id/attachments` | Upload attachment | All |
| DELETE | `/api/transactions/:id/attachments/:attachmentId` | Delete attachment | All |
| POST | `/api/transactions/bulk-import` | Bulk import transactions | Finance/Admin |
| POST | `/api/transactions/scan-receipt` | AI scan receipt | All |
| GET | `/api/transactions/export` | Export to CSV/Excel | Finance/Admin |

Query Parameters:
- `departmentId` - Filter by department
- `categoryId` - Filter by category
- `vendorId` - Filter by vendor
- `budgetId` - Filter by budget
- `status` - Filter by status
- `type` - Filter by type (expense, income)
- `startDate` - Filter from date
- `endDate` - Filter to date
- `search` - Search in description/vendor
- `page` - Pagination page
- `limit` - Items per page

---

### Vendors Routes (`/api/vendors`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/vendors` | List all vendors | All |
| GET | `/api/vendors/:id` | Get vendor details | All |
| POST | `/api/vendors` | Create new vendor | Finance/Admin |
| PUT | `/api/vendors/:id` | Update vendor | Finance/Admin |
| DELETE | `/api/vendors/:id` | Delete vendor | Admin |
| GET | `/api/vendors/:id/transactions` | Get vendor transactions | All |
| GET | `/api/vendors/top-spending` | Get top spending vendors | All |

---

### Reports Routes (`/api/reports`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/reports/summary` | Financial summary (revenue, expense, profit) | All |
| GET | `/api/reports/department-distribution` | Budget by department | All |
| GET | `/api/reports/category-breakdown` | Spending by category | All |
| GET | `/api/reports/trend` | Spending trend over time | All |
| GET | `/api/reports/budget-vs-actual` | Budget vs actual comparison | All |
| GET | `/api/reports/vendor-analytics` | Vendor spending analytics | Finance/Admin |
| POST | `/api/reports/export/pdf` | Export report as PDF | Finance/Admin |
| POST | `/api/reports/export/excel` | Export report as Excel | Finance/Admin |

Query Parameters:
- `period` - 'daily', 'monthly', 'quarterly', 'yearly'
- `fiscalYear` - Filter by fiscal year
- `startDate` - Custom start date
- `endDate` - Custom end date
- `departmentId` - Filter by department
- `categoryId` - Filter by category

---

### Dashboard Routes (`/api/dashboard`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/dashboard/overview` | Main dashboard stats | All |
| GET | `/api/dashboard/spending-trend` | Spending trend chart data | All |
| GET | `/api/dashboard/category-breakdown` | Category pie chart data | All |
| GET | `/api/dashboard/recent-transactions` | Recent transactions list | All |
| GET | `/api/dashboard/budget-status` | Budget utilization status | All |
| GET | `/api/dashboard/alerts` | Budget/spending alerts | All |

Query Parameters:
- `period` - 'day', 'month', 'year'

---

### Notifications Routes (`/api/notifications`)

| Method | Endpoint | Description | Role |
|--------|----------|-------------|------|
| GET | `/api/notifications` | List user notifications | All |
| PUT | `/api/notifications/:id/read` | Mark as read | All |
| PUT | `/api/notifications/read-all` | Mark all as read | All |
| DELETE | `/api/notifications/:id` | Delete notification | All |
| GET | `/api/notifications/settings` | Get notification settings | All |
| PUT | `/api/notifications/settings` | Update notification settings | All |

---

## 🔐 Role-Based Access Control (RBAC)

### Roles

| Role | Description |
|------|-------------|
| `admin` | Full access to all features, manage team, approve budgets |
| `finance` | Manage budgets, approve transactions, view all reports |
| `staff` | View dashboards, submit transactions, view own data |

### Permission Matrix

| Feature | Admin | Finance | Staff |
|---------|-------|---------|-------|
| Dashboard | ✅ | ✅ | ✅ |
| View Transactions | ✅ | ✅ | ✅ |
| Create Transactions | ✅ | ✅ | ✅ (own) |
| Approve Transactions | ✅ | ✅ | ❌ |
| View Budgets | ✅ | ✅ | ✅ |
| Manage Budgets | ✅ | ✅ | ❌ |
| Approve Budgets | ✅ | ❌ | ❌ |
| View Reports | ✅ | ✅ | ✅ (limited) |
| Export Reports | ✅ | ✅ | ❌ |
| Manage Categories | ✅ | ❌ | ❌ |
| Manage Departments | ✅ | ❌ | ❌ |
| Manage Team | ✅ | ❌ | ❌ |
| Settings | ✅ | ✅ (limited) | ✅ (profile only) |

---

## 🤖 AI Service Features

### Receipt/Invoice Scanner
- Endpoint: `POST /api/transactions/scan-receipt`
- Upload receipt image (PDF, PNG, JPG)
- Use OCR to extract:
  - Vendor name
  - Amount
  - Date
  - Description
  - Category (AI suggestion)
- Return structured data with confidence score

### Budget Predictions (Future)
- Analyze historical spending patterns
- Predict future budget needs
- Identify anomalies in spending

---

## 📊 Response Formats

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      { "field": "amount", "message": "Amount must be a positive number" }
    ]
  }
}
```

---

## 🚀 Implementation Phases

### Phase 1: Core Setup
1. Initialize Express.js project with TypeScript
2. Configure DrizzleORM with PostgreSQL
3. Set up Better Auth integration
4. Create database migrations
5. Implement auth middleware

### Phase 2: Core Features
1. User management & profiles
2. Departments CRUD
3. Categories CRUD
4. Budgets CRUD with history
5. Transactions CRUD with approval flow

### Phase 3: Dashboard & Reports
1. Dashboard overview API
2. Charts data endpoints
3. Report generation
4. PDF/Excel export

### Phase 4: Advanced Features
1. AI receipt scanner integration
2. Notification system
3. Budget alerts
4. Audit logging

### Phase 5: Polish
1. Performance optimization
2. Caching layer (Redis)
3. Rate limiting
4. API documentation (Swagger)

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "express": "^4.18.x",
    "drizzle-orm": "^0.29.x",
    "postgres": "^3.4.x",
    "better-auth": "^0.5.x",
    "zod": "^3.22.x",
    "@types/express": "^4.17.x",
    "cors": "^2.8.x",
    "helmet": "^7.1.x",
    "multer": "^1.4.x",
    "jsonwebtoken": "^9.0.x",
    "bcryptjs": "^2.4.x",
    "date-fns": "^3.2.x",
    "uuid": "^9.0.x"
  },
  "devDependencies": {
    "typescript": "^5.3.x",
    "drizzle-kit": "^0.20.x",
    "tsx": "^4.7.x",
    "nodemon": "^3.0.x"
  }
}
```

---

## 🔧 Environment Variables

```env
# Database
DATABASE_URL=postgres://user:password@localhost:5432/budgeting_ai

# Better Auth
BETTER_AUTH_SECRET=your-secret-key
BETTER_AUTH_URL=http://localhost:3001

# OAuth Providers (optional)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
MICROSOFT_CLIENT_ID=
MICROSOFT_CLIENT_SECRET=

# File Upload (optional)
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# AI Service (optional)
AI_OCR_API_KEY=
AI_OCR_ENDPOINT=

# Email (optional)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

# App
NODE_ENV=development
PORT=3001
CORS_ORIGIN=http://localhost:5173
```
