import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RiInstagramLine, RiTwitterXLine, RiFacebookBoxLine,
  RiYoutubeLine, RiLinkedinBoxLine,
  RiArrowRightLine, RiSendPlaneLine,
} from 'react-icons/ri';

const fleetLinks  = ['Ferrari 296 GTB', 'Lamborghini Huracán', 'Porsche 911 Turbo', 'Rolls-Royce Ghost', 'Range Rover SV'];
const quickLinks  = ['About PrimeDrive', 'Services', 'Fleet', 'Testimonials', 'Blog', 'Careers'];
const legalLinks  = ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Cancellation Policy'];

const socials = [
  { icon: <RiInstagramLine size={18} />,   label: 'Instagram', href: '#' },
  { icon: <RiTwitterXLine size={18} />,    label: 'Twitter',   href: '#' },
  { icon: <RiFacebookBoxLine size={18} />, label: 'Facebook',  href: '#' },
  { icon: <RiYoutubeLine size={18} />,     label: 'YouTube',   href: '#' },
  { icon: <RiLinkedinBoxLine size={18} />, label: 'LinkedIn',  href: '#' },
];

export default function Footer() {
  const [email, setEmail]       = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer style={{ background: '#080D18', borderTop: '1px solid rgba(212,175,55,0.12)' }}>

      {/* Top CTA Banner */}
      <div
        className="relative overflow-hidden py-16"
        style={{ background: 'linear-gradient(135deg, rgba(212,175,55,0.08) 0%, rgba(15,23,42,0.5) 50%, rgba(212,175,55,0.05) 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(212,175,55,0.07) 0%, transparent 70%)' }}
        />
        <div className="container-luxury relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-light mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Ready to Drive <em className="gradient-text not-italic">Beyond?</em>
            </h2>
            <p className="text-muted text-base mb-8 max-w-lg mx-auto">
              Your dream car is waiting. Reserve it now and experience the extraordinary.
            </p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="btn-gold text-xs px-10 py-4"
              onClick={() => document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Browse Our Fleet
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#D4AF37] to-[#8B7520] flex items-center justify-center">
                <span className="text-black font-black text-sm">P</span>
              </div>
              <span className="text-xl font-black tracking-[0.12em] uppercase">
                Prime<span className="gradient-text">Drive</span>
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-6">
              The world's most exclusive car rental experience. Curated luxury vehicles, white-glove service, and unforgettable journeys.
            </p>

            {/* Socials */}
            <div className="flex gap-3 flex-wrap">
              {socials.map(({ icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 glass rounded-full flex items-center justify-center text-muted hover:text-gold hover:border-[rgba(212,175,55,0.4)] transition-colors"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <RiArrowRightLine className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-gold text-xs" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fleet */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Our Fleet</h4>
            <ul className="flex flex-col gap-3">
              {fleetLinks.map((car) => (
                <li key={car}>
                  <a
                    href="#fleet"
                    className="text-sm text-muted hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <RiArrowRightLine className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-gold text-xs" />
                    {car}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Stay Updated</h4>
            <p className="text-sm text-muted mb-5 leading-relaxed">
              Get exclusive offers, new arrivals, and luxury travel inspiration delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-[rgba(212,175,55,0.5)] transition-all"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-gold w-full text-xs py-3 flex items-center justify-center gap-2"
              >
                {subscribed ? '✓ Subscribed!' : <><RiSendPlaneLine size={14} /> Subscribe</>}
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-luxury py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted text-center sm:text-left">
            © {new Date().getFullYear()} PrimeDrive. All rights reserved. Crafted with excellence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            {legalLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-muted hover:text-gold transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
