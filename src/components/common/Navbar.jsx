import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X, User, LogOut, ChevronDown } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const { user, logout, isAuthenticated, isAdmin } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setDropOpen(false)
    navigate('/')
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream-50/95 backdrop-blur-md shadow-sm border-b border-jaggery-100' : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container-custom flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-jaggery-600 flex items-center justify-center">
            <span className="text-cream-50 font-display font-bold text-sm">S</span>
          </div>
          <div className="leading-none">
            <div className="font-display font-semibold text-earth-900 text-base group-hover:text-jaggery-600 transition-colors">Shrinath</div>
            <div className="font-mono text-[9px] tracking-widest text-earth-500 uppercase">Agro Products</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive ? 'text-jaggery-600 bg-jaggery-50' : 'text-earth-700 hover:text-earth-900 hover:bg-earth-50'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link to="/cart" className="relative p-2 text-earth-700 hover:text-jaggery-600 transition-colors">
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-jaggery-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] min-h-[18px]"
              >
                {totalItems}
              </motion.span>
            )}
          </Link>

          {/* Auth */}
          {isAuthenticated() ? (
            <div className="relative hidden md:block">
              <button
                onClick={() => setDropOpen(!dropOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-earth-100 hover:bg-earth-200 text-earth-800 text-sm font-medium transition-all"
              >
                <User size={15} />
                <span>{user?.name?.split(' ')[0]}</span>
                <ChevronDown size={13} className={`transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {dropOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-earth-100 overflow-hidden"
                  >
                    <Link to="/dashboard" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm text-earth-700 hover:bg-jaggery-50 hover:text-jaggery-700 transition-colors">
                      <User size={14} /> My Dashboard
                    </Link>
                    {isAdmin() && (
                      <Link to="/admin" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm text-earth-700 hover:bg-jaggery-50 hover:text-jaggery-700 transition-colors">
                        <span className="text-[10px] font-mono uppercase tracking-wide bg-jaggery-100 text-jaggery-700 px-1.5 py-0.5 rounded">Admin</span> Panel
                      </Link>
                    )}
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <LogOut size={14} /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login" className="btn-ghost text-sm">Login</Link>
              <Link to="/register" className="btn-primary text-sm py-2.5 px-5">Register</Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-earth-700">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-cream-50 border-t border-jaggery-100 overflow-hidden"
          >
            <div className="container-custom py-4 flex flex-col gap-1">
              {navLinks.map(({ to, label }) => (
                <NavLink key={to} to={to} onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => `px-4 py-3 rounded-xl text-sm font-medium ${isActive ? 'bg-jaggery-50 text-jaggery-700' : 'text-earth-700'}`}
                >
                  {label}
                </NavLink>
              ))}
              <div className="mt-3 pt-3 border-t border-earth-100 flex gap-2">
                {isAuthenticated() ? (
                  <>
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="btn-outline flex-1 justify-center text-sm py-2.5">Dashboard</Link>
                    <button onClick={() => { handleLogout(); setMenuOpen(false) }} className="btn-ghost text-red-600">Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-outline flex-1 justify-center text-sm py-2.5">Login</Link>
                    <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary flex-1 justify-center text-sm py-2.5">Register</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
