import { motion } from 'framer-motion'
import { Leaf, Heart, Globe, Users } from 'lucide-react'

const founders = [
  {
    name: 'Sanjay Choundkar',
    role: 'Co-Founder & CEO',
    bio: 'A passionate agricultural entrepreneur with roots in sugarcane farming. Sanjay grew up watching his family produce jaggery and dedicated his life to scaling this tradition with modern distribution while preserving every traditional practice.',
    initials: 'SC',
    color: 'bg-jaggery-700',
  },
  {
    name: 'Gahininath Borkar',
    role: 'Co-Founder & Operations Head',
    bio: 'With deep expertise in supply chain management and a lifelong connection to Maharashtra\'s farming communities, Gahininath ensures that every product leaving our facility meets the highest standards of purity and quality.',
    initials: 'GB',
    color: 'bg-earth-700',
  },
]

const values = [
  {
    icon: Leaf,
    title: 'Sustainable Agriculture',
    desc: 'We promote eco-friendly farming practices that protect the soil, water, and future harvests for generations to come.',
  },
  {
    icon: Heart,
    title: 'Farmer Welfare',
    desc: 'We pay our partner farmers above market rates, ensuring they receive fair compensation for their labor and expertise.',
  },
  {
    icon: Globe,
    title: 'Zero Chemicals',
    desc: 'Our commitment to chemical-free production means every product is safe for your family and the environment.',
  },
  {
    icon: Users,
    title: 'Community First',
    desc: 'We reinvest in farming communities through education, infrastructure, and direct employment programs.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-jaggery-700 pt-32 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80')` }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <p className="section-label text-jaggery-200 mb-4">Who We Are</p>
          <h1 className="font-display text-6xl md:text-7xl text-cream-100 leading-tight">
            Rooted in Fields,
            <br />
            <span className="italic">Driven by Purpose</span>
          </h1>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="section-label mb-4">Our Story</p>
              <h2 className="font-display text-5xl text-earth-900 mb-8 leading-tight">
                A Promise to the
                <br />
                <span className="italic text-jaggery-600">Farming Community</span>
              </h2>
              <div className="space-y-5 font-body text-earth-600 leading-relaxed">
                <p>
                  Shrinath Agro Products was born out of a simple yet powerful idea: 
                  that the world deserves to taste jaggery the way it was meant to be — 
                  pure, natural, and made with care.
                </p>
                <p>
                  Growing up in Maharashtra's sugarcane belt, our founders Sanjay Choundkar 
                  and Gahininath Borkar witnessed firsthand the struggles of small-scale jaggery 
                  farmers who could not compete with mass-produced, chemically-treated alternatives.
                </p>
                <p>
                  In 2020, they founded Shrinath Agro Products with a dual mission: to preserve 
                  Maharashtra's traditional jaggery-making heritage and to create a sustainable 
                  livelihood for farming families across the region.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=800&q=80"
                  alt="Jaggery farm"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-jaggery-600 p-8 w-56">
                <p className="font-display text-5xl text-cream-100">50+</p>
                <p className="font-body text-xs tracking-widest uppercase text-jaggery-200 mt-2">Partner Farmers Across Maharashtra</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision */}
      <section className="py-24 bg-earth-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                label: 'Our Mission',
                text: 'To deliver the purest, most authentic jaggery to every Indian home while creating sustainable livelihoods for traditional farmers.',
              },
              {
                label: 'Our Vision',
                text: 'A future where natural, chemical-free jaggery is the preferred sweetener in every kitchen, and where farmers thrive from their ancestral craft.',
              },
              {
                label: 'Our Promise',
                text: 'Every block, every gram of jaggery we sell is crafted with the same care, honesty, and respect for nature that guided our founders.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-1 bg-jaggery-500 mx-auto mb-6" />
                <h3 className="font-display text-2xl text-cream-100 mb-4">{item.label}</h3>
                <p className="font-body text-earth-400 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="section-label mb-3">The People Behind</p>
            <h2 className="section-title">
              Our <span className="italic text-jaggery-600">Founders</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {founders.map((founder, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="flex flex-col items-center text-center p-10 border border-earth-100 hover:border-jaggery-300 transition-colors"
              >
                <div className={`w-24 h-24 ${founder.color} flex items-center justify-center mb-6`}>
                  <span className="font-display text-3xl text-cream-100">{founder.initials}</span>
                </div>
                <h3 className="font-display text-3xl text-earth-900 mb-1">{founder.name}</h3>
                <p className="font-body text-xs tracking-widest uppercase text-jaggery-500 mb-6">{founder.role}</p>
                <p className="font-body text-earth-500 leading-relaxed">{founder.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-jaggery-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="section-label mb-3">What Drives Us</p>
            <h2 className="section-title">
              Our Core <span className="italic text-jaggery-600">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-8 bg-white border border-earth-100 text-center hover:shadow-lg transition-shadow"
              >
                <v.icon size={28} className="text-jaggery-600 mx-auto mb-5" />
                <h3 className="font-display text-xl text-earth-900 mb-3">{v.title}</h3>
                <p className="font-body text-sm text-earth-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Farmers section */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">Our Farmers</p>
              <h2 className="font-display text-5xl text-earth-900 mb-6 leading-tight">
                The Hands That
                <br />
                <span className="italic text-jaggery-600">Craft It All</span>
              </h2>
              <p className="font-body text-earth-600 leading-relaxed mb-5">
                Our network of over 50 partner farmers across Maharashtra forms the backbone 
                of Shrinath Agro Products. These dedicated families have been cultivating 
                sugarcane and making jaggery for generations.
              </p>
              <p className="font-body text-earth-600 leading-relaxed">
                We visit each farm personally, maintaining relationships built on trust, 
                transparency, and mutual respect. When you buy from us, you're supporting 
                these real people and their families directly.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80"
                  alt="Our farmers"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-4">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80"
                    alt="Sugarcane fields"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1586771107445-d3ca888129ce?w=600&q=80"
                    alt="Jaggery production"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
