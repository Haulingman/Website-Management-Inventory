import express from 'express'
import cors from 'cors'
import { config } from 'dotenv'
config({ path: '../../.env' })
import { toNodeHandler } from 'better-auth/node'
import { auth } from './auth.js'
import dashboardRouter from './routes/dashboard.js'
import transactionsRouter from './routes/transactions.js'
import budgetsRouter from './routes/budgets.js'
import categoriesRouter from './routes/categories.js'
import reportsRouter from './routes/reports.js'
import settingsRouter from './routes/settings.js'

const app = express()
const PORT = parseInt(process.env.API_PORT || '3001')

// CORS
console.log('DEBUG: CORS_ORIGINS from env:', process.env.CORS_ORIGINS)
const corsOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173').split(',')
app.use(
    cors({
        origin: corsOrigins,
        credentials: true,
    })
)

// Better Auth handler — must be before express.json()
// to handle its own body parsing
app.all('/api/auth/*', toNodeHandler(auth))

// Body parsing for remaining routes
app.use(express.json())

// API Routes
app.use('/api/dashboard', dashboardRouter)
app.use('/api/transactions', transactionsRouter)
app.use('/api/budgets', budgetsRouter)
app.use('/api/categories', categoriesRouter)
app.use('/api/reports', reportsRouter)
app.use('/api/settings', settingsRouter)

// Health check
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
    console.log(`🚀 API server running on http://localhost:${PORT}`)
    console.log(`📦 CORS allowed origins: ${corsOrigins.join(', ')}`)
})
