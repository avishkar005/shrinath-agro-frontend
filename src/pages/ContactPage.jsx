import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <>
      <div className="bg-earth-900 pt-32 pb-16">
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80')` }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="section-label text-jaggery-400 mb-4">Get In Touch</p>
          <h1 className="font-display text-6xl md:text-7xl text-cream-100">Contact Us</h1>
        </div>
      </div>

      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <p className="section-label mb-4">We'd Love to Hear</p>
              <h2 className="font-display text-4xl text-earth-900 mb-8 leading-tight">
                From Bulk Orders to
                <br />
                <span className="italic text-jaggery-600">Simple Queries</span>
              </h2>
              <p className="font-body text-earth-600 leading-relaxed mb-10">
                Whether you're a retailer interested in bulk purchases, a customer with 
                questions, or just someone who wants to know more about our jaggery — 
                we're always happy to connect.
              </p>

              <div className="space-y-6">
                {[
                  { icon: MapPin, label: 'Location', value: 'Maharashtra, India' },
                  { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
                  { icon: Mail, label: 'Email', value: 'hello@shrinathagroproducts.com' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-center gap-5"
                  >
                    <div className="w-12 h-12 bg-jaggery-100 flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-jaggery-700" />
                    </div>
                    <div>
                      <p className="font-body text-xs tracking-widest uppercase text-earth-400 mb-0.5">{item.label}</p>
                      <p className="font-body text-earth-800">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-white p-10 border border-earth-100"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-10">
                  <CheckCircle size={48} className="text-forest-500 mb-4" />
                  <h3 className="font-display text-3xl text-earth-900 mb-3">Message Sent!</h3>
                  <p className="font-body text-earth-500">We'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                    className="btn-outline mt-8"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Name *</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Email *</label>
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
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Phone</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Subject</label>
                      <select name="subject" value={form.subject} onChange={handleChange} className="input-field">
                        <option value="">Select topic</option>
                        <option value="order">Order Enquiry</option>
                        <option value="bulk">Bulk Purchase</option>
                        <option value="general">General Query</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-earth-500 block mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="input-field resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <>Send Message <Send size={14} /></>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
