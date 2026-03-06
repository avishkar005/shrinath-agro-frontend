import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Package, User, Clock, ChevronRight, Edit2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'
import { MOCK_PRODUCTS } from '../utils/mockData'

const mockOrders = [
  { id: 'ORD-001', date: '2024-03-15', status: 'Delivered', total: 540, items: 3 },
  { id: 'ORD-002', date: '2024-04-02', status: 'Processing', total: 350, items: 1 },
  { id: 'ORD-003', date: '2024-04-20', status: 'Shipped', total: 860, items: 4 },
]

const statusColors = {
  Delivered: 'bg-green-100 text-green-700',
  Processing: 'bg-yellow-100 text-yellow-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Cancelled: 'bg-red-100 text-red-700',
}

export default function DashboardPage() {
  const { user, logout } = useAuth()
  const { items, removeFromCart, updateQty, total, count } = useCart()
  const [activeTab, setActiveTab] = useState('overview')
  const navigate = useNavigate()

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Package },
    { id: 'orders', label: 'My Orders', icon: ShoppingBag },
    { id: 'cart', label: `Cart (${count})`, icon: ShoppingBag },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      {/* Header */}
      <div className="bg-earth-900 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            <div>
              <p className="section-label text-jaggery-400 mb-2">My Account</p>
              <h1 className="font-display text-4xl text-cream-100">
                Welcome, {user?.name?.split(' ')[0]}
              </h1>
            </div>
            <button onClick={() => { logout(); navigate('/') }} className="font-body text-xs tracking-widest uppercase text-earth-400 hover:text-cream-200 transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-56 shrink-0">
            <nav className="space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left font-body text-sm tracking-wider transition-all ${
                    activeTab === tab.id
                      ? 'bg-jaggery-600 text-white'
                      : 'text-earth-600 hover:bg-jaggery-50 hover:text-jaggery-700'
                  }`}
                >
                  <tab.icon size={15} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                  {[
                    { label: 'Total Orders', value: mockOrders.length, icon: ShoppingBag },
                    { label: 'Cart Items', value: count, icon: Package },
                    { label: 'Total Spent', value: `₹${mockOrders.reduce((a, o) => a + o.total, 0)}`, icon: Clock },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 border border-earth-100">
                      <stat.icon size={20} className="text-jaggery-500 mb-3" />
                      <p className="font-display text-3xl text-earth-900">{stat.value}</p>
                      <p className="font-body text-xs tracking-widest uppercase text-earth-400 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-earth-100 p-6 mb-6">
                  <h3 className="font-display text-2xl text-earth-900 mb-4">Recent Orders</h3>
                  <div className="space-y-3">
                    {mockOrders.slice(0, 2).map(order => (
                      <div key={order.id} className="flex items-center justify-between py-3 border-b border-earth-50 last:border-0">
                        <div>
                          <p className="font-body text-sm text-earth-800 font-medium">{order.id}</p>
                          <p className="font-body text-xs text-earth-400">{order.date} · {order.items} items</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`font-body text-xs px-3 py-1 rounded-full ${statusColors[order.status]}`}>{order.status}</span>
                          <span className="font-display text-lg text-earth-900">₹{order.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-jaggery-50 border border-jaggery-100 p-6">
                  <h3 className="font-display text-xl text-earth-900 mb-3">Discover More Products</h3>
                  <p className="font-body text-sm text-earth-500 mb-4">Explore our full range of natural jaggery products.</p>
                  <Link to="/products" className="btn-primary text-xs">
                    Browse Products <ChevronRight size={14} />
                  </Link>
                </div>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                <h2 className="font-display text-3xl text-earth-900 mb-6">My Orders</h2>
                <div className="space-y-4">
                  {mockOrders.map(order => (
                    <div key={order.id} className="bg-white border border-earth-100 p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="font-body text-xs tracking-widest uppercase text-earth-400 mb-1">Order ID</p>
                          <p className="font-body text-earth-800 font-medium">{order.id}</p>
                        </div>
                        <div>
                          <p className="font-body text-xs tracking-widest uppercase text-earth-400 mb-1">Date</p>
                          <p className="font-body text-earth-800">{order.date}</p>
                        </div>
                        <div>
                          <p className="font-body text-xs tracking-widest uppercase text-earth-400 mb-1">Items</p>
                          <p className="font-body text-earth-800">{order.items}</p>
                        </div>
                        <div>
                          <p className="font-body text-xs tracking-widest uppercase text-earth-400 mb-1">Total</p>
                          <p className="font-display text-2xl text-earth-900">₹{order.total}</p>
                        </div>
                        <span className={`font-body text-xs px-4 py-2 ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'cart' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                <h2 className="font-display text-3xl text-earth-900 mb-6">Your Cart</h2>
                {items.length === 0 ? (
                  <div className="bg-white border border-earth-100 p-16 text-center">
                    <ShoppingBag size={40} className="text-earth-200 mx-auto mb-4" />
                    <p className="font-display text-2xl text-earth-400 mb-2">Your cart is empty</p>
                    <Link to="/products" className="btn-primary mt-6 inline-flex">Browse Products</Link>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {items.map(item => (
                        <div key={item.id} className="bg-white border border-earth-100 p-5 flex gap-5">
                          <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover" />
                          <div className="flex-1">
                            <h4 className="font-display text-xl text-earth-900">{item.name}</h4>
                            <p className="font-body text-xs text-earth-400">{item.weight}</p>
                            <div className="flex items-center gap-4 mt-3">
                              <div className="flex items-center border border-earth-200">
                                <button onClick={() => updateQty(item.id, item.quantity - 1)} className="px-3 py-1 text-earth-600 hover:bg-jaggery-50">−</button>
                                <span className="px-4 py-1 font-body text-sm">{item.quantity}</span>
                                <button onClick={() => updateQty(item.id, item.quantity + 1)} className="px-3 py-1 text-earth-600 hover:bg-jaggery-50">+</button>
                              </div>
                              <button onClick={() => removeFromCart(item.id)} className="font-body text-xs text-red-400 hover:text-red-600">Remove</button>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-display text-2xl text-jaggery-700">₹{item.price * item.quantity}</p>
                            <p className="font-body text-xs text-earth-400">₹{item.price} each</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-jaggery-50 border border-jaggery-100 p-6 flex justify-between items-center">
                      <div>
                        <p className="font-body text-xs tracking-widest uppercase text-earth-500">Total Amount</p>
                        <p className="font-display text-4xl text-earth-900">₹{total}</p>
                      </div>
                      <button className="btn-primary">
                        Place Order <ChevronRight size={14} />
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                <h2 className="font-display text-3xl text-earth-900 mb-6">My Profile</h2>
                <div className="bg-white border border-earth-100 p-8">
                  <div className="flex items-center gap-5 mb-8">
                    <div className="w-16 h-16 bg-jaggery-600 flex items-center justify-center">
                      <span className="font-display text-2xl text-cream-100">{user?.name?.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl text-earth-900">{user?.name}</h3>
                      <p className="font-body text-sm text-earth-400">{user?.role}</p>
                    </div>
                  </div>
                  <div className="space-y-5">
                    {[
                      { label: 'Full Name', value: user?.name },
                      { label: 'Email Address', value: user?.email },
                      { label: 'Phone', value: user?.phone || 'Not set' },
                    ].map((field, i) => (
                      <div key={i} className="flex justify-between items-center py-4 border-b border-earth-50">
                        <div>
                          <p className="font-body text-xs tracking-widest uppercase text-earth-400 mb-1">{field.label}</p>
                          <p className="font-body text-earth-800">{field.value}</p>
                        </div>
                        <button className="text-earth-400 hover:text-jaggery-600 transition-colors">
                          <Edit2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
