import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email format'
    if (!form.phone.trim()) newErrors.phone = 'Phone is required'
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) newErrors.phone = 'Enter valid 10-digit Indian mobile number'
    if (!form.password) newErrors.password = 'Password is required'
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (form.password !== form.confirm) newErrors.confirm = 'Passwords do not match'
    return newErrors
  }

  const handleChange = e => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))
    setErrors(p => ({ ...p, [e.target.name]: '' }))
    setApiError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length > 0) { setErrors(v); return }

    setLoading(true)
    try {
      try {
        const res = await authAPI.register({ name: form.name, email: form.email, phone: form.phone, password: form.password })
        login(res.data.user, res.data.token)
      } catch {
        // Mock registration
        const mockUser = { id: Date.now().toString(), name: form.name, email: form.email, phone: form.phone, role: 'USER' }
        login(mockUser, 'mock-jwt-token-' + Date.now())
      }
      navigate('/dashboard')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const passwordStrength = () => {
    const p = form.password
    if (!p) return null
    if (p.length < 4) return { label: 'Weak', color: 'bg-red-400', w: 'w-1/4' }
    if (p.length < 6) return { label: 'Fair', color: 'bg-yellow-400', w: 'w-2/4' }
    if (p.length < 10) return { label: 'Good', color: 'bg-blue-400', w: 'w-3/4' }
    return { label: 'Strong', color: 'bg-green-400', w: 'w-full' }
  }
  const strength = passwordStrength()

  return (
    <div className="min-h-screen bg-cream-50 flex">
      {/* Left */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1586771107445-d3ca888129ce?w=1200&q=90')` }}
        />
        <div className="absolute inset-0 bg-jaggery-900/70" />
        <div className="absolute inset-0 flex flex-col justify-end p-16">
          <Link to="/" className="mb-auto">
            <h2 className="font-display text-3xl text-cream-100">Shrinath</h2>
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-jaggery-300">Agro Products</p>
          </Link>
          <div className="space-y-4">
            {['Chemical-free jaggery', 'Direct from farmers', 'Traditional methods', 'Fast delivery'].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle size={16} className="text-jaggery-400 shrink-0" />
                <span className="font-body text-cream-200 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-md py-8"
        >
          <Link to="/" className="lg:hidden flex flex-col mb-10">
            <span className="font-display text-2xl text-earth-900">Shrinath</span>
            <span className="font-body text-[10px] tracking-[0.35em] uppercase text-jaggery-500">Agro Products</span>
          </Link>

          <p className="section-label mb-3">Join Us</p>
          <h1 className="font-display text-5xl text-earth-900 mb-2">Create Account</h1>
          <p className="font-body text-earth-500 mb-10 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-jaggery-600 hover:text-jaggery-700 underline underline-offset-2">
              Sign in
            </Link>
          </p>

          {apiError && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-6 text-sm font-body">
              <AlertCircle size={16} className="shrink-0" />
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Full Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={`input-field ${errors.name ? 'border-red-400' : ''}`}
                placeholder="Your full name"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1 font-body">{errors.name}</p>}
            </div>

            <div>
              <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Email Address *</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1 font-body">{errors.email}</p>}
            </div>

            <div>
              <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Phone Number *</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className={`input-field ${errors.phone ? 'border-red-400' : ''}`}
                placeholder="10-digit mobile number"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1 font-body">{errors.phone}</p>}
            </div>

            <div>
              <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Password *</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  className={`input-field pr-12 ${errors.password ? 'border-red-400' : ''}`}
                  placeholder="Min. 6 characters"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-earth-400">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {strength && (
                <div className="mt-2">
                  <div className="h-1 bg-earth-100 rounded-full">
                    <div className={`h-full ${strength.color} ${strength.w} rounded-full transition-all`} />
                  </div>
                  <p className="text-xs text-earth-400 mt-1 font-body">{strength.label}</p>
                </div>
              )}
              {errors.password && <p className="text-red-500 text-xs mt-1 font-body">{errors.password}</p>}
            </div>

            <div>
              <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Confirm Password *</label>
              <input
                name="confirm"
                type="password"
                value={form.confirm}
                onChange={handleChange}
                className={`input-field ${errors.confirm ? 'border-red-400' : ''}`}
                placeholder="Repeat your password"
              />
              {errors.confirm && <p className="text-red-500 text-xs mt-1 font-body">{errors.confirm}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2">
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating Account...
                </span>
              ) : 'Create Account'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
