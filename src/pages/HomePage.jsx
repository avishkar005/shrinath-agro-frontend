import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Shield, Truck, Award } from 'lucide-react'
import ProductCard from '../components/products/ProductCard'
import { MOCK_PRODUCTS, TESTIMONIALS, PROCESS_STEPS } from '../utils/mockData'

function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=90')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-earth-900/80 via-earth-900/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-900/40 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="section-label text-jaggery-300 mb-6"
          >
            Since 2020 · Maharashtra, India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-display text-6xl md:text-7xl lg:text-8xl text-cream-100 leading-[0.9] mb-8"
          >
            Pure Natural
            <br />
            <span className="text-jaggery-400 italic">Jaggery</span>
            <br />
            Direct From
            <br />
            Farmers
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-body text-earth-200 text-lg leading-relaxed mb-10 max-w-md"
          >
            Shrinath Agro Products delivers authentic, chemical-free jaggery 
            made using traditional methods — straight from our farmers' fields to your table.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/products" className="btn-primary">
              Shop Now <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 border border-cream-200/40 text-cream-200 px-8 py-4 font-body font-medium tracking-widest text-sm uppercase hover:bg-white/10 transition-all duration-300">
              Our Story
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-0 left-0 right-0 z-10 bg-jaggery-700/90 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { num: '50+', label: 'Partner Farmers' },
            { num: '100%', label: 'Chemical Free' },
            { num: '10,000+', label: 'Happy Customers' },
            { num: '4', label: 'Product Variants' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-3xl text-cream-100">{stat.num}</p>
              <p className="font-body text-[10px] tracking-widest uppercase text-jaggery-200 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function FeaturedProducts() {
  const featured = MOCK_PRODUCTS.slice(0, 4)

  return (
    <section className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="section-label mb-3">Our Collection</p>
            <h2 className="section-title">
              Featured<br />
              <span className="italic text-jaggery-600">Products</span>
            </h2>
          </div>
          <Link to="/products" className="btn-outline self-start md:self-auto">
            View All Products <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  const reasons = [
    { icon: Leaf, title: 'Chemical Free', desc: 'Zero preservatives, zero artificial additives. Pure jaggery as nature intended.' },
    { icon: Shield, title: 'Quality Tested', desc: 'Each batch undergoes rigorous quality checks before reaching your doorstep.' },
    { icon: Truck, title: 'Farm Direct', desc: 'We source directly from partner farmers, ensuring freshness and fair pricing.' },
    { icon: Award, title: 'Traditional Methods', desc: 'Made using age-old techniques passed down through generations of farmers.' },
  ]

  return (
    <section className="py-24 bg-earth-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="w-full h-full bg-gradient-to-l from-jaggery-400 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label text-jaggery-400 mb-4">Why Choose Us</p>
            <h2 className="font-display text-5xl md:text-6xl text-cream-100 leading-tight mb-8">
              Nature's sweetness,
              <br />
              <span className="italic text-jaggery-400">unchanged.</span>
            </h2>
            <p className="font-body text-earth-300 leading-relaxed">
              At Shrinath Agro Products, we believe that the best sweetener is one that 
              hasn't been tampered with. Our jaggery carries the full spectrum of sugarcane's 
              natural goodness — iron, magnesium, potassium — preserved through careful, 
              traditional processing.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-jaggery-400 font-body text-sm tracking-widest uppercase mt-8 hover:text-jaggery-300 transition-colors">
              Learn Our Story <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-7 border border-earth-700 hover:border-jaggery-700 transition-colors group"
              >
                <r.icon size={24} className="text-jaggery-500 mb-4 group-hover:text-jaggery-400 transition-colors" />
                <h3 className="font-display text-xl text-cream-100 mb-2">{r.title}</h3>
                <p className="font-body text-sm text-earth-400 leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function OurProcess() {
  return (
    <section className="py-24 bg-jaggery-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="section-label mb-3">How It's Made</p>
          <h2 className="section-title">
            From Farm
            <span className="italic text-jaggery-600"> to Table</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative p-8 border border-earth-200"
            >
              <span className="font-display text-7xl text-jaggery-100 absolute top-4 right-4 leading-none select-none">
                {step.step}
              </span>
              <div className="relative z-10">
                <div className="w-12 h-1 bg-jaggery-500 mb-6" />
                <h3 className="font-display text-2xl text-earth-900 mb-3">{step.title}</h3>
                <p className="font-body text-sm text-earth-500 leading-relaxed">{step.description}</p>
              </div>
              {i < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 w-5 h-5 bg-jaggery-500 rotate-45" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="section-label mb-3">Testimonials</p>
          <h2 className="section-title">
            What Our
            <span className="italic text-jaggery-600"> Customers Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="p-8 bg-jaggery-50 border border-jaggery-100"
            >
              <div className="flex gap-1 mb-6">
                {Array(t.rating).fill(0).map((_, j) => (
                  <span key={j} className="text-jaggery-500 text-lg">★</span>
                ))}
              </div>
              <p className="font-display text-lg text-earth-800 leading-relaxed italic mb-8">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-jaggery-600 flex items-center justify-center text-cream-50 font-display text-sm">
                  {t.initials}
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-earth-800">{t.name}</p>
                  <p className="font-body text-xs text-earth-500 tracking-wide">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1593766827139-de9eb27b9a27?w=800&q=80"
                alt="Farmers at work"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-jaggery-600 flex items-center justify-center p-6 text-center">
              <div>
                <p className="font-display text-4xl text-cream-100">5+</p>
                <p className="font-body text-xs tracking-widest uppercase text-jaggery-200 mt-1">Years of Excellence</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label mb-4">Our Story</p>
            <h2 className="section-title mb-6">
              Rooted in
              <br />
              <span className="italic text-jaggery-600">Tradition</span>
            </h2>
            <p className="font-body text-earth-600 leading-relaxed mb-5">
              Founded by Sanjay Choundkar and Gahininath Borkar, Shrinath Agro Products 
              was born from a deep respect for Maharashtra's farming heritage and a desire 
              to share the purest jaggery with the world.
            </p>
            <p className="font-body text-earth-600 leading-relaxed mb-8">
              We work directly with over 50 farmers, ensuring fair wages, sustainable 
              practices, and the preservation of traditional jaggery-making techniques 
              that have existed for centuries.
            </p>
            <Link to="/about" className="btn-primary">
              Meet Our Founders <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&q=80')` }}
      />
      <div className="absolute inset-0 bg-earth-900/75" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center max-w-3xl mx-auto px-6"
      >
        <p className="section-label text-jaggery-300 mb-5">Start Your Journey</p>
        <h2 className="font-display text-5xl md:text-6xl text-cream-100 leading-tight mb-8">
          Experience the Purity
          <br />
          <span className="italic text-jaggery-400">of Natural Jaggery</span>
        </h2>
        <p className="font-body text-earth-300 mb-10 leading-relaxed">
          Join thousands of families who have made the switch to chemical-free, 
          traditionally made jaggery from Shrinath Agro Products.
        </p>
        <Link to="/products" className="btn-primary text-base px-10 py-5">
          Shop Now <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <WhyChooseUs />
      <OurProcess />
      <Testimonials />
      <AboutPreview />
      <CTA />
    </>
  )
}
