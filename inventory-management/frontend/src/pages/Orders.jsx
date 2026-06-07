import { useState, useEffect } from 'react'
import { getOrders, getProducts, getCustomers, createOrder, updateOrder, deleteOrder } from '../api/client'
import { Plus, X, Trash2, Search } from 'lucide-react'
import { StatusBadge } from './Dashboard'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [statusModal, setStatusModal] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')

  // Order form state
  const [customerId, setCustomerId] = useState('')
  const [notes, setNotes] = useState('')
  const [items, setItems] = useState([{ product_id: '', quantity: 1 }])

  const load = () =>
    Promise.all([getOrders(), getProducts(), getCustomers()])
      .then(([o, p, c]) => { setOrders(o); setProducts(p); setCustomers(c) })
      .finally(() => setLoading(false))

  useEffect(() => { load() }, [])

  const openNew = () => {
    setCustomerId(''); setNotes(''); setItems([{ product_id: '', quantity: 1 }]); setError(''); setModal(true)
  }

  const addItem = () => setItems(prev => [...prev, { product_id: '', quantity: 1 }])
  const removeItem = (i) => setItems(prev => prev.filter((_, idx) => idx !== i))
  const updateItem = (i, field, val) => setItems(prev => prev.map((item, idx) => idx === i ? { ...item, [field]: val } : item))

  const getSubtotal = () => items.reduce((sum, item) => {
    const p = products.find(p => p.id === Number(item.product_id))
    return sum + (p ? p.price * (item.quantity || 0) : 0)
  }, 0)

  const handleSubmit = async () => {
    setError(''); setSaving(true)
    try {
      const payload = {
        customer_id: Number(customerId),
        notes,
        items: items.filter(i => i.product_id).map(i => ({ product_id: Number(i.product_id), quantity: Number(i.quantity) }))
      }
      await createOrder(payload)
      setModal(false); load()
    } catch (e) {
      setError(e.response?.data?.detail || 'Something went wrong')
    } finally { setSaving(false) }
  }

  const handleStatusUpdate = async (status) => {
    try { await updateOrder(statusModal.id, { status }); setStatusModal(null); load() }
    catch (e) { alert(e.response?.data?.detail || 'Error') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this order? Stock will be restored.')) return
    try { await deleteOrder(id); load() }
    catch (e) { alert(e.response?.data?.detail || 'Error') }
  }

  const filtered = orders.filter(o => {
    const customer = customers.find(c => c.id === o.customer_id)
    return (
      String(o.id).includes(search) ||
      (customer?.name || '').toLowerCase().includes(search.toLowerCase()) ||
      o.status.includes(search.toLowerCase())
    )
  })

  const STATUS_FLOW = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']

  return (
    <div>
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-wrap">
            <Search size={14} />
            <input className="search-input" placeholder="Search orders..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <button className="btn btn-primary" onClick={openNew}><Plus size={14} /> New Order</button>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Orders <span style={{ color: 'var(--text2)', fontWeight: 400 }}>({filtered.length})</span></h2>
        </div>
        <div className="table-wrap">
          {loading ? <div className="loading">Loading...</div> : filtered.length === 0 ? (
            <div className="empty-state"><div className="icon">🛒</div><p>No orders found</p></div>
          ) : (
            <table>
              <thead>
                <tr><th>Order #</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(o => {
                  const customer = customers.find(c => c.id === o.customer_id)
                  return (
                    <tr key={o.id}>
                      <td><strong>#{o.id}</strong></td>
                      <td>{customer?.name || `Customer #${o.customer_id}`}</td>
                      <td>{o.items?.length || 0} item(s)</td>
                      <td>₹{o.total_amount.toFixed(2)}</td>
                      <td>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setStatusModal(o)}>
                          <StatusBadge status={o.status} />
                        </button>
                      </td>
                      <td style={{ color: 'var(--text2)', fontSize: 12 }}>{new Date(o.created_at).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(o.id)}><Trash2 size={12} /></button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Create Order Modal */}
      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal" style={{ maxWidth: 640 }}>
            <div className="modal-header">
              <h2>New Order</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}><X size={14} /></button>
            </div>
            <div className="modal-body">
              {error && <div className="alert alert-error">{error}</div>}
              <div className="form-group">
                <label className="form-label">Customer *</label>
                <select className="form-control" value={customerId} onChange={e => setCustomerId(e.target.value)}>
                  <option value="">Select customer...</option>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.name} — {c.email}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Order Items *</label>
                {items.map((item, i) => {
                  const selectedProduct = products.find(p => p.id === Number(item.product_id))
                  return (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 100px auto', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                      <select className="form-control" value={item.product_id} onChange={e => updateItem(i, 'product_id', e.target.value)}>
                        <option value="">Select product...</option>
                        {products.map(p => (
                          <option key={p.id} value={p.id}>{p.name} (₹{p.price}) — Stock: {p.stock_quantity}</option>
                        ))}
                      </select>
                      <input
                        className="form-control"
                        type="number" min="1"
                        max={selectedProduct?.stock_quantity || 999}
                        value={item.quantity}
                        onChange={e => updateItem(i, 'quantity', e.target.value)}
                        placeholder="Qty"
                      />
                      <button className="btn btn-danger btn-sm" onClick={() => removeItem(i)} disabled={items.length === 1}><Trash2 size={12} /></button>
                    </div>
                  )
                })}
                <button className="btn btn-ghost btn-sm mt-4" onClick={addItem}><Plus size={12} /> Add Item</button>
              </div>

              {getSubtotal() > 0 && (
                <div style={{ background: 'var(--bg3)', padding: '12px 16px', borderRadius: 8, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text2)', fontSize: 13 }}>Estimated Total</span>
                  <strong style={{ fontSize: 18 }}>₹{getSubtotal().toFixed(2)}</strong>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Notes</label>
                <input className="form-control" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Optional order notes" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit} disabled={saving || !customerId || items.every(i => !i.product_id)}>
                {saving ? 'Placing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      {statusModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setStatusModal(null)}>
          <div className="modal" style={{ maxWidth: 400 }}>
            <div className="modal-header">
              <h2>Update Order #{statusModal.id}</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => setStatusModal(null)}><X size={14} /></button>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--text2)', marginBottom: 16, fontSize: 13 }}>Current: <StatusBadge status={statusModal.status} /></p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {STATUS_FLOW.map(s => (
                  <button key={s} className={`btn ${s === statusModal.status ? 'btn-primary' : 'btn-ghost'}`} onClick={() => handleStatusUpdate(s)}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                    {s === statusModal.status && ' (current)'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
