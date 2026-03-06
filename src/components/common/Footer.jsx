import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-earth-950 text-cream-200">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-jaggery-500 flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">S</span>
              </div>
              <div>
                <div className="font-display font-semibold text-cream-100 text-lg">Shrinath Agro Products</div>
                <div className="font-mono text-[9px] tracking-widest text-earth-400 uppercase">Pure • Natural • Traditional</div>
              </div>
            </div>
            <p className="text-earth-400 text-sm leading-relaxed max-w-sm mb-6">
              Delivering authentic, chemical-free jaggery made using traditional methods, straight from the farms of Maharashtra to your home.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-earth-700 flex items-center justify-center text-earth-400 hover:border-jaggery-500 hover:text-jaggery-400 transition-colors">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-earth-400 mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[['/', 'Home'], ['/products', 'Products'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-earth-300 hover:text-jaggery-400 text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-earth-400 mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-earth-300 text-sm">
                <MapPin size={14} className="mt-0.5 text-jaggery-500 flex-shrink-0" />
                <span>Kolhapur, Maharashtra,<br />India - 416001</span>
              </li>
              <li className="flex items-center gap-3 text-earth-300 text-sm">
                <Phone size={14} className="text-jaggery-500" />
                <a href="tel:+919876543210" className="hover:text-jaggery-400 transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3 text-earth-300 text-sm">
                <Mail size={14} className="text-jaggery-500" />
                <a href="mailto:hello@shrinathagroProducts.com" className="hover:text-jaggery-400 transition-colors">hello@shrinathagroProducts.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-earth-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-earth-500 text-xs">© 2024 Shrinath Agro Products. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Shipping Policy'].map(item => (
              <a key={item} href="#" className="text-earth-500 hover:text-earth-300 text-xs transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
