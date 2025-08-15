import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import AppRoutes from './routes'

export default function App() {
  const loc = useLocation()
  const authed = !!localStorage.getItem('auth_token')

  return (
    <div>
      <div className="navbar">
        <div className="brand">🧾 Billing ERP</div>
        {authed && (
          <>
            <Link to="/invoices" className="muted">Invoices</Link>
            <Link to="/invoices/new" className="muted">New Invoice</Link>
            <Link to="/customers" className="muted">Customers</Link>
            <Link to="/products" className="muted">Products</Link>
            <Link to="/reports/sales" className="muted">Reports</Link>
            <Link to="/settings" className="muted">Settings</Link>
            <button
              className="btn"
              onClick={() => { localStorage.removeItem('auth_token'); location.href='/login' }}
            >
              Logout
            </button>
          </>
        )}
        {!authed && loc.pathname !== '/login' && <Link to="/login" className="btn">Login</Link>}
      </div>
      <div className="container">
        <AppRoutes />
      </div>
    </div>
  )
}
