import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
})

// Products
export const getProducts = () => API.get('/api/products/').then(r => r.data)
export const getProduct = (id) => API.get(`/api/products/${id}`).then(r => r.data)
export const createProduct = (data) => API.post('/api/products/', data).then(r => r.data)
export const updateProduct = (id, data) => API.put(`/api/products/${id}`, data).then(r => r.data)
export const deleteProduct = (id) => API.delete(`/api/products/${id}`)

// Customers
export const getCustomers = () => API.get('/api/customers/').then(r => r.data)
export const getCustomer = (id) => API.get(`/api/customers/${id}`).then(r => r.data)
export const createCustomer = (data) => API.post('/api/customers/', data).then(r => r.data)
export const updateCustomer = (id, data) => API.put(`/api/customers/${id}`, data).then(r => r.data)
export const deleteCustomer = (id) => API.delete(`/api/customers/${id}`)

// Orders
export const getOrders = () => API.get('/api/orders/').then(r => r.data)
export const getOrder = (id) => API.get(`/api/orders/${id}`).then(r => r.data)
export const createOrder = (data) => API.post('/api/orders/', data).then(r => r.data)
export const updateOrder = (id, data) => API.put(`/api/orders/${id}`, data).then(r => r.data)
export const deleteOrder = (id) => API.delete(`/api/orders/${id}`)

export default API
