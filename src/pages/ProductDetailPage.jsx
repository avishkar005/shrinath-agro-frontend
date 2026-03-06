import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, ChevronLeft, Star, Package, Shield } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { MOCK_PRODUCTS } from '../utils/mockData'
import ProductCard from '../components/products/ProductCard'

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = MOCK_PRODUCTS.find(p => p.id === id)
  const related = MOCK_PRODUCTS.filter(p => p.id !== id).slice(0, 3)
  const { addToCart } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50">
      <div className="text-center">
        <p className="font-display text-3xl text-earth-400 mb-4">Product not found</p>
        <Link to="/products" className="btn-outline">Back to Products</Link>
      </div>
    </div>
  )

  const handleAddToCart = () => {
    if (!isAuthenticated) { navigate('/login'); return }
    addToCart(product)
  }

  return (
    <>
      <div className="pt-28 pb-8 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Link to="/products" className="inline-flex items-center gap-2 font-body text-sm text-earth-500 hover:text-jaggery-600 transition-colors mb-8">
            <ChevronLeft size={14} /> Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-square overflow-hidden">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
              </div>
              {product.badge && (
                <div className="absolute top-4 left-4 bg-jaggery-600 text-cream-50 text-xs tracking-widest uppercase px-4 py-1.5 font-body">
                  {product.badge}
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col justify-center"
            >
              <p className="section-label mb-3">{product.category}</p>
              <h1 className="font-display text-5xl text-earth-900 mb-4 leading-tight">{product.name}</h1>

              <div className="flex items-center gap-2 mb-6">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={14} fill="#d4801f" className="text-jaggery-500" />
                ))}
                <span className="font-body text-xs text-earth-400 ml-2">4.9 (128 reviews)</span>
              </div>

              <p className="font-display text-5xl text-jaggery-700 mb-2">₹{product.price}</p>
              <p className="font-body text-sm text-earth-500 mb-6">{product.weight} · In Stock ({product.stockQuantity} units)</p>

              <p className="font-body text-earth-600 leading-relaxed mb-8">{product.description}</p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Shield, label: 'Chemical Free' },
                  { icon: Package, label: 'Farm Direct' },
                  { icon: Star, label: 'Premium Quality' },
                ].map((feature, i) => (
                  <div key={i} className="text-center p-4 bg-jaggery-50 border border-jaggery-100">
                    <feature.icon size={18} className="text-jaggery-600 mx-auto mb-2" />
                    <p className="font-body text-xs text-earth-600">{feature.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button onClick={handleAddToCart} className="btn-primary flex-1 justify-center">
                  <ShoppingBag size={16} /> Add to Cart
                </button>
                <Link to="/cart" className="btn-outline px-6">View Cart</Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="py-20 bg-cream-50 border-t border-earth-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-4xl text-earth-900 mb-10">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>
    </>
  )
}
