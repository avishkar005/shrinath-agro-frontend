import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/products/ProductCard'
import { MOCK_PRODUCTS } from '../utils/mockData'

const CATEGORIES = ['All', 'blocks', 'powder', 'liquid', 'cubes', 'sweets']

export default function ProductsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('default')

  const filtered = useMemo(() => {
    let result = [...MOCK_PRODUCTS]

    if (search.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category !== 'All') {
      result = result.filter(p => p.category === category)
    }

    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price)
    else if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name))

    return result
  }, [search, category, sortBy])

  return (
    <>
      {/* Page Header */}
      <div className="bg-earth-900 pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=80')` }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <p className="section-label text-jaggery-400 mb-4">Pure & Natural</p>
          <h1 className="font-display text-6xl md:text-7xl text-cream-100">
            Our Products
          </h1>
        </div>
      </div>

      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-12">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-earth-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-11"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-earth-400 hover:text-earth-700">
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Category filters */}
            <div className="flex items-center gap-2 flex-wrap">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`font-body text-xs tracking-widest uppercase px-5 py-3 border transition-all ${
                    category === cat
                      ? 'bg-jaggery-600 text-white border-jaggery-600'
                      : 'border-earth-200 text-earth-600 hover:border-jaggery-400 hover:text-jaggery-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={14} className="text-earth-500" />
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="input-field py-2.5 text-sm"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
          </div>

          {/* Results */}
          <div className="mb-6">
            <p className="font-body text-sm text-earth-500">
              Showing <span className="text-jaggery-700 font-medium">{filtered.length}</span> products
            </p>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="font-display text-3xl text-earth-300 mb-3">No products found</p>
              <p className="font-body text-earth-400 text-sm">Try adjusting your search or filters</p>
              <button
                onClick={() => { setSearch(''); setCategory('All') }}
                className="mt-6 btn-outline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
