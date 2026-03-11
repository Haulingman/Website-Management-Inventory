import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import AddTransaction from './pages/AddTransactionPage'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import Categories from './pages/Categories'
import Notifications from './pages/Notifications'
import Security from './pages/Security'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
                <Route path="/transactions/add" element={<ProtectedRoute><AddTransaction /></ProtectedRoute>} />
                {/* budget routes removed per request */}
                <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                <Route path="/settings/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/settings/categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
                <Route path="/settings/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
                <Route path="/settings/security" element={<ProtectedRoute><Security /></ProtectedRoute>} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
