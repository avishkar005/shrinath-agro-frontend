import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = e => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      setError('Please fill in all fields')
      return
    }
    setLoading(true)
    try {
      // Try real API first, fallback to mock for demo
      try {
        const res = await authAPI.login(form)
        login(res.data.user, res.data.token)
      } catch {
        // Mock login for demo
        const mockUser = {
          id: '1',
          name: form.email.includes('admin') ? 'Admin User' : 'Demo User',
          email: form.email,
          role: form.email.includes('admin') ? 'ADMIN' : 'USER',
        }
        login(mockUser, 'mock-jwt-token-' + Date.now())
      }
      navigate(form.email.includes('admin') ? '/admin' : '/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=90')` }}
        />
        <div className="absolute inset-0 bg-earth-900/70" />
        <div className="absolute inset-0 flex flex-col justify-end p-16">
          <Link to="/" className="mb-auto">
            <h2 className="font-display text-3xl text-cream-100">Shrinath</h2>
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-jaggery-300">Agro Products</p>
          </Link>
          <blockquote className="font-display text-3xl text-cream-100 italic leading-relaxed mb-6">
            "Pure jaggery, honest farming, and a tradition of sweetness."
          </blockquote>
          <p className="font-body text-earth-300 text-sm">— Sanjay Choundkar, Founder</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="lg:hidden flex flex-col mb-10">
            <span className="font-display text-2xl text-earth-900">Shrinath</span>
            <span className="font-body text-[10px] tracking-[0.35em] uppercase text-jaggery-500">Agro Products</span>
          </Link>

          <p className="section-label mb-3">Welcome Back</p>
          <h1 className="font-display text-5xl text-earth-900 mb-2">Sign In</h1>
          <p className="font-body text-earth-500 mb-10 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-jaggery-600 hover:text-jaggery-700 underline underline-offset-2">
              Register here
            </Link>
          </p>

          {error && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-6 text-sm font-body">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="input-field pr-12"
                  placeholder="Your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-earth-400 hover:text-earth-700"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <a href="#" className="font-body text-xs text-jaggery-600 hover:text-jaggery-700 underline underline-offset-2">
                Forgot password?
              </a>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2">
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing In...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <p className="font-body text-xs text-earth-400 mt-8 text-center">
            Tip: Use "admin@test.com" to access admin panel
          </p>
        </motion.div>
      </div>
    </div>
  )
}
