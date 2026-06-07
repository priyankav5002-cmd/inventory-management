import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Customers from './pages/Customers'
import Orders from './pages/Orders'

const PAGE_TITLES = {
  dashboard: { title: 'Dashboard', breadcrumb: 'Overview' },
  products: { title: 'Products', breadcrumb: 'Inventory / Products' },
  customers: { title: 'Customers', breadcrumb: 'People / Customers' },
  orders: { title: 'Orders', breadcrumb: 'Sales / Orders' },
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const { title, breadcrumb } = PAGE_TITLES[page]

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />
      case 'products': return <Products />
      case 'customers': return <Customers />
      case 'orders': return <Orders />
    }
  }

  return (
    <div className="layout">
      <Sidebar page={page} setPage={setPage} />
      <div className="main">
        <div className="topbar">
          <div>
            <h1>{title}</h1>
            <div className="breadcrumb">{breadcrumb}</div>
          </div>
        </div>
        <div className="page-content">
          {renderPage()}
        </div>
      </div>
    </div>
  )
}
