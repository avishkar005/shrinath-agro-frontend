import { motion } from 'framer-motion'
import { Trash2, ShoppingBag, ArrowRight, ChevronLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function CartPage() {
  const { items, removeFromCart, updateQty, total, count, clearCart } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (!isAuthenticated) { navigate('/login'); return }
    alert('Order placed successfully! (Backend integration required)')
    clearCart()
  }

  return (
    <>
      <div className="bg-earth-900 pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="section-label text-jaggery-400 mb-3">Your Selection</p>
          <h1 className="font-display text-6xl text-cream-100">Shopping Cart</h1>
        </div>
      </div>

      <section className="py-16 bg-cream-50 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Link to="/products" className="inline-flex items-center gap-2 font-body text-sm text-earth-500 hover:text-jaggery-600 mb-8 transition-colors">
            <ChevronLeft size={14} /> Continue Shopping
          </Link>

          {items.length === 0 ? (
            <div className="text-center py-24">
              <ShoppingBag size={48} className="text-earth-200 mx-auto mb-5" />
              <h2 className="font-display text-4xl text-earth-400 mb-3">Your cart is empty</h2>
              <p className="font-body text-earth-400 mb-8">Add some natural jaggery goodness!</p>
              <Link to="/products" className="btn-primary">Browse Products</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white border border-earth-100 p-5 flex gap-5"
                  >
                    <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl text-earth-900">{item.name}</h3>
                      <p className="font-body text-xs text-earth-400 mt-0.5">{item.weight}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center border border-earth-200">
                          <button onClick={() => updateQty(item.id, item.quantity - 1)} className="px-3 py-1.5 text-earth-600 hover:bg-jaggery-50 transition-colors">−</button>
                          <span className="px-5 py-1.5 font-body text-sm border-x border-earth-200">{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)} className="px-3 py-1.5 text-earth-600 hover:bg-jaggery-50 transition-colors">+</button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-earth-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-display text-2xl text-jaggery-700">₹{item.price * item.quantity}</p>
                      <p className="font-body text-xs text-earth-400 mt-1">₹{item.price} × {item.quantity}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white border border-earth-100 p-8 sticky top-28">
                  <h3 className="font-display text-2xl text-earth-900 mb-6">Order Summary</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between font-body text-sm text-earth-600">
                      <span>Subtotal ({count} items)</span>
                      <span>₹{total}</span>
                    </div>
                    <div className="flex justify-between font-body text-sm text-earth-600">
                      <span>Delivery</span>
                      <span className="text-forest-500">Free</span>
                    </div>
                    <div className="h-px bg-earth-100 my-3" />
                    <div className="flex justify-between">
                      <span className="font-body text-earth-800 font-medium">Total</span>
                      <span className="font-display text-3xl text-earth-900">₹{total}</span>
                    </div>
                  </div>

                  <button onClick={handleCheckout} className="btn-primary w-full justify-center">
                    {isAuthenticated ? 'Place Order' : 'Login to Checkout'}
                    <ArrowRight size={14} />
                  </button>

                  <p className="font-body text-xs text-earth-400 text-center mt-4">
                    Free delivery on all orders
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
