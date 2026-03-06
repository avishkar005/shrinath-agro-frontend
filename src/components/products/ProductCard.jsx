import { motion } from 'framer-motion'
import { ShoppingBag, Eye } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleAddToCart = (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    addToCart(product)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="card-product"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-earth-900/0 group-hover:bg-earth-900/20 transition-all duration-500" />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 bg-jaggery-600 text-cream-50 text-[10px] tracking-widest uppercase px-3 py-1 font-body">
            {product.badge}
          </div>
        )}

        {/* Quick actions */}
        <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/products/${product.id}`}
            className="w-9 h-9 bg-white flex items-center justify-center text-earth-700 hover:bg-jaggery-600 hover:text-white transition-colors"
          >
            <Eye size={15} />
          </Link>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-jaggery-500 mb-1">{product.weight}</p>
            <h3 className="font-display text-xl text-earth-900 leading-tight">{product.name}</h3>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl text-jaggery-700">₹{product.price}</p>
          </div>
        </div>

        <p className="font-body text-sm text-earth-500 leading-relaxed mt-3 line-clamp-2">
          {product.description}
        </p>

        <button
          onClick={handleAddToCart}
          className="mt-5 w-full flex items-center justify-center gap-2 bg-jaggery-50 border border-jaggery-200 text-jaggery-700 py-3 font-body text-xs tracking-widest uppercase hover:bg-jaggery-600 hover:text-white hover:border-jaggery-600 transition-all duration-300"
        >
          <ShoppingBag size={14} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  )
}
