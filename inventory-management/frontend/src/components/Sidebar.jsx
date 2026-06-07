import { Package, Users, ShoppingCart, BarChart2, Home } from 'lucide-react'

export default function Sidebar({ page, setPage }) {
  const items = [
    { key: 'dashboard', label: 'Dashboard', icon: Home },
    { key: 'products', label: 'Products', icon: Package },
    { key: 'customers', label: 'Customers', icon: Users },
    { key: 'orders', label: 'Orders', icon: ShoppingCart },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">📦</div>
        <div>
          <span>StockFlow<br /><small>Inventory System</small></span>
        </div>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-section">Navigation</div>
        {items.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            className={`nav-item ${page === key ? 'active' : ''}`}
            onClick={() => setPage(key)}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
