import { useState, useEffect } from 'react'
import { getProducts, getCustomers, getOrders } from '../api/client'
import { Package, Users, ShoppingCart, DollarSign, AlertTriangle } from 'lucide-react'

export default function Dashboard() {
  const [data, setData] = useState({ products: [], customers: [], orders: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getProducts(), getCustomers(), getOrders()])
      .then(([products, customers, orders]) => setData({ products, customers, orders }))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="loading">Loading dashboard...</div>

  const totalRevenue = data.orders.reduce((s, o) => s + o.total_amount, 0)
  const lowStock = data.products.filter(p => p.stock_quantity <= 5)
  const pendingOrders = data.orders.filter(o => o.status === 'pending')

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-label">Total Products</div>
          <div className="stat-value">{data.products.length}</div>
          <div className="stat-sub">In catalog</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-label">Customers</div>
          <div className="stat-value">{data.customers.length}</div>
          <div className="stat-sub">Registered</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Total Orders</div>
          <div className="stat-value">{data.orders.length}</div>
          <div className="stat-sub">{pendingOrders.length} pending</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-label">Revenue</div>
          <div className="stat-value">₹{totalRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
          <div className="stat-sub">All orders</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <div className="card-header">
            <h2>⚠️ Low Stock Alert</h2>
            <span className="badge badge-red">{lowStock.length} items</span>
          </div>
          <div className="table-wrap">
            {lowStock.length === 0 ? (
              <div className="empty-state" style={{ padding: 30 }}>✅ All products well stocked</div>
            ) : (
              <table>
                <thead><tr><th>Product</th><th>SKU</th><th>Stock</th></tr></thead>
                <tbody>
                  {lowStock.map(p => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td><span className="mono">{p.sku}</span></td>
                      <td><span className="low-stock">{p.stock_quantity}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>🕐 Recent Orders</h2>
          </div>
          <div className="table-wrap">
            {data.orders.length === 0 ? (
              <div className="empty-state" style={{ padding: 30 }}>No orders yet</div>
            ) : (
              <table>
                <thead><tr><th>Order #</th><th>Status</th><th>Amount</th></tr></thead>
                <tbody>
                  {data.orders.slice(-5).reverse().map(o => (
                    <tr key={o.id}>
                      <td>#{o.id}</td>
                      <td><StatusBadge status={o.status} /></td>
                      <td>₹{o.total_amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function StatusBadge({ status }) {
  const map = {
    pending: 'badge-yellow',
    confirmed: 'badge-blue',
    shipped: 'badge-purple',
    delivered: 'badge-green',
    cancelled: 'badge-red',
  }
  return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>
}
