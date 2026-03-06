import { useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Users, ShoppingBag, Plus, Edit2, Trash2, X, Check, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { MOCK_PRODUCTS } from '../utils/mockData'

const TABS = ['Dashboard', 'Products', 'Orders', 'Users']

const mockOrders = [
  { id: 'ORD-001', user: 'Priya Sharma', total: 540, status: 'Delivered', date: '2024-03-15', items: 3 },
  { id: 'ORD-002', user: 'Rajesh Patil', total: 350, status: 'Processing', date: '2024-04-02', items: 1 },
  { id: 'ORD-003', user: 'Anita Deshmukh', total: 860, status: 'Shipped', date: '2024-04-20', items: 4 },
]

const mockUsers = [
  { id: '1', name: 'Priya Sharma', email: 'priya@example.com', role: 'USER', orders: 3 },
  { id: '2', name: 'Rajesh Patil', email: 'rajesh@example.com', role: 'USER', orders: 5 },
  { id: '3', name: 'Admin User', email: 'admin@test.com', role: 'ADMIN', orders: 0 },
]

const statusColors = {
  Delivered: 'bg-green-100 text-green-700',
  Processing: 'bg-yellow-100 text-yellow-700',
  Shipped: 'bg-blue-100 text-blue-700',
}

function ProductModal({ product, onClose, onSave }) {
  const [form, setForm] = useState(product || {
    name: '', description: '', price: '', weight: '', imageUrl: '', stockQuantity: '', category: 'blocks',
  })

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSave = (e) => {
    e.preventDefault()
    onSave({ ...form, id: product?.id || Date.now().toString(), price: Number(form.price), stockQuantity: Number(form.stockQuantity) })
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl text-earth-900">{product ? 'Edit Product' : 'Add Product'}</h2>
          <button onClick={onClose} className="text-earth-400 hover:text-earth-700"><X size={18} /></button>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          {[
            { name: 'name', label: 'Product Name', type: 'text' },
            { name: 'price', label: 'Price (₹)', type: 'number' },
            { name: 'weight', label: 'Weight (e.g. 1 kg)', type: 'text' },
            { name: 'stockQuantity', label: 'Stock Quantity', type: 'number' },
            { name: 'imageUrl', label: 'Image URL', type: 'url' },
          ].map(field => (
            <div key={field.name}>
              <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">{field.label}</label>
              <input
                name={field.name}
                type={field.type}
                value={form[field.name] || ''}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>
          ))}
          <div>
            <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Category</label>
            <select name="category" value={form.category} onChange={handleChange} className="input-field">
              {['blocks', 'powder', 'liquid', 'cubes', 'sweets'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Description</label>
            <textarea
              name="description"
              value={form.description || ''}
              onChange={handleChange}
              required
              rows={3}
              className="input-field resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1 justify-center">
              <Check size={14} /> Save Product
            </button>
            <button type="button" onClick={onClose} className="btn-outline flex-1 justify-center">Cancel</button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

export default function AdminPage() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [products, setProducts] = useState(MOCK_PRODUCTS)
  const [modal, setModal] = useState(null) // null | 'add' | product object
  const [deleteId, setDeleteId] = useState(null)

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle size={40} className="text-red-400 mx-auto mb-4" />
          <p className="font-display text-2xl text-earth-900 mb-2">Access Denied</p>
          <p className="font-body text-earth-500 mb-6">Admin access required</p>
          <button onClick={() => navigate('/')} className="btn-outline">Go Home</button>
        </div>
      </div>
    )
  }

  const handleSaveProduct = (product) => {
    if (modal === 'add') {
      setProducts(p => [...p, product])
    } else {
      setProducts(p => p.map(pr => pr.id === product.id ? product : pr))
    }
    setModal(null)
  }

  const handleDelete = (id) => {
    setProducts(p => p.filter(pr => pr.id !== id))
    setDeleteId(null)
  }

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      {modal && (
        <ProductModal
          product={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSaveProduct}
        />
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white p-8 max-w-sm w-full text-center">
            <AlertCircle size={32} className="text-red-400 mx-auto mb-4" />
            <h3 className="font-display text-2xl text-earth-900 mb-2">Delete Product?</h3>
            <p className="font-body text-earth-500 mb-6 text-sm">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => handleDelete(deleteId)} className="flex-1 bg-red-600 text-white py-3 font-body text-sm uppercase tracking-wider hover:bg-red-700 transition-colors">Delete</button>
              <button onClick={() => setDeleteId(null)} className="flex-1 btn-outline">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-earth-900 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div>
            <p className="section-label text-jaggery-400 mb-2">Admin Panel</p>
            <h1 className="font-display text-4xl text-cream-100">Shrinath Admin</h1>
          </div>
          <button onClick={() => { logout(); navigate('/') }} className="font-body text-xs tracking-widest uppercase text-earth-400 hover:text-cream-200">
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        {/* Tabs */}
        <div className="flex gap-0 border-b border-earth-200 mb-8">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-body text-xs tracking-widest uppercase px-6 py-4 border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-jaggery-600 text-jaggery-700'
                  : 'border-transparent text-earth-500 hover:text-earth-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {activeTab === 'Dashboard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              {[
                { label: 'Total Products', value: products.length, icon: Package, color: 'bg-jaggery-600' },
                { label: 'Total Orders', value: mockOrders.length, icon: ShoppingBag, color: 'bg-earth-700' },
                { label: 'Total Users', value: mockUsers.length, icon: Users, color: 'bg-forest-500' },
              ].map((stat, i) => (
                <div key={i} className="bg-white border border-earth-100 p-6 flex items-center gap-5">
                  <div className={`w-12 h-12 ${stat.color} flex items-center justify-center shrink-0`}>
                    <stat.icon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="font-display text-3xl text-earth-900">{stat.value}</p>
                    <p className="font-body text-xs tracking-widest uppercase text-earth-400">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-earth-100 p-6">
              <h3 className="font-display text-2xl text-earth-900 mb-5">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full font-body text-sm">
                  <thead>
                    <tr className="border-b border-earth-100">
                      {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date'].map(h => (
                        <th key={h} className="text-left py-3 px-4 text-xs tracking-widest uppercase text-earth-400">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {mockOrders.map(order => (
                      <tr key={order.id} className="border-b border-earth-50 hover:bg-jaggery-50 transition-colors">
                        <td className="py-3 px-4 text-earth-800 font-medium">{order.id}</td>
                        <td className="py-3 px-4 text-earth-700">{order.user}</td>
                        <td className="py-3 px-4 text-earth-600">{order.items}</td>
                        <td className="py-3 px-4 font-display text-lg text-earth-900">₹{order.total}</td>
                        <td className="py-3 px-4"><span className={`text-xs px-3 py-1 rounded-full ${statusColors[order.status]}`}>{order.status}</span></td>
                        <td className="py-3 px-4 text-earth-500">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Products */}
        {activeTab === 'Products' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-display text-3xl text-earth-900">Products ({products.length})</h2>
              <button onClick={() => setModal('add')} className="btn-primary">
                <Plus size={14} /> Add Product
              </button>
            </div>
            <div className="bg-white border border-earth-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full font-body text-sm">
                  <thead className="bg-jaggery-50">
                    <tr>
                      {['Product', 'Category', 'Price', 'Weight', 'Stock', 'Actions'].map(h => (
                        <th key={h} className="text-left py-3 px-5 text-xs tracking-widest uppercase text-earth-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product.id} className="border-t border-earth-50 hover:bg-cream-50 transition-colors">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-cover" />
                            <span className="text-earth-800 font-medium">{product.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-5 text-earth-500 capitalize">{product.category}</td>
                        <td className="py-4 px-5 font-display text-lg text-earth-900">₹{product.price}</td>
                        <td className="py-4 px-5 text-earth-500">{product.weight}</td>
                        <td className="py-4 px-5">
                          <span className={`text-xs px-2 py-1 ${product.stockQuantity > 50 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {product.stockQuantity}
                          </span>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex gap-2">
                            <button onClick={() => setModal(product)} className="p-2 text-earth-400 hover:text-jaggery-600 hover:bg-jaggery-50 transition-colors">
                              <Edit2 size={14} />
                            </button>
                            <button onClick={() => setDeleteId(product.id)} className="p-2 text-earth-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Orders */}
        {activeTab === 'Orders' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="font-display text-3xl text-earth-900 mb-6">All Orders</h2>
            <div className="space-y-4">
              {mockOrders.map(order => (
                <div key={order.id} className="bg-white border border-earth-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex gap-8">
                    <div>
                      <p className="font-body text-xs tracking-widest uppercase text-earth-400">Order ID</p>
                      <p className="font-body font-medium text-earth-800">{order.id}</p>
                    </div>
                    <div>
                      <p className="font-body text-xs tracking-widest uppercase text-earth-400">Customer</p>
                      <p className="font-body text-earth-800">{order.user}</p>
                    </div>
                    <div>
                      <p className="font-body text-xs tracking-widest uppercase text-earth-400">Date</p>
                      <p className="font-body text-earth-800">{order.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className="font-display text-2xl text-earth-900">₹{order.total}</p>
                    <select className="input-field py-2 text-sm" defaultValue={order.status}>
                      {['Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Users */}
        {activeTab === 'Users' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="font-display text-3xl text-earth-900 mb-6">All Users</h2>
            <div className="bg-white border border-earth-100 overflow-hidden">
              <table className="w-full font-body text-sm">
                <thead className="bg-jaggery-50">
                  <tr>
                    {['Name', 'Email', 'Role', 'Orders'].map(h => (
                      <th key={h} className="text-left py-3 px-5 text-xs tracking-widest uppercase text-earth-500">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map(u => (
                    <tr key={u.id} className="border-t border-earth-50 hover:bg-cream-50">
                      <td className="py-4 px-5 text-earth-800 font-medium">{u.name}</td>
                      <td className="py-4 px-5 text-earth-500">{u.email}</td>
                      <td className="py-4 px-5">
                        <span className={`text-xs px-3 py-1 ${u.role === 'ADMIN' ? 'bg-jaggery-100 text-jaggery-700' : 'bg-earth-100 text-earth-700'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-earth-500">{u.orders}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
