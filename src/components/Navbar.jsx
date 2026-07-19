import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri';
import AnimatedButton from './ui/AnimatedButton';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#fleet', label: 'Fleet' },
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Why Choose Us' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
            ? 'glass-strong shadow-[0_4px_30px_rgba(0,0,0,0.4)] py-3'
            : 'bg-transparent py-5'
          }`}
      >
        <div className="container-luxury flex items-center justify-between">

          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-2 select-none"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#D4AF37] to-[#8B7520] flex items-center justify-center">
              <span className="text-black font-black text-sm leading-none">P</span>
            </div>
            <span
              className="text-xl font-black tracking-[0.12em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '0.15em' }}
            >
              Prime<span className="gradient-text">Drive</span>
            </span>
          </motion.a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => handleLinkClick(href)}
                  className={`text-sm font-medium tracking-wide transition-colors duration-300 relative group ${activeLink === href ? 'text-[#D4AF37]' : 'text-[#94A3B8] hover:text-white'
                    }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-[#D4AF37] transition-all duration-300 ${activeLink === href ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:block">
            <AnimatedButton
              variant="gold"
              onClick={() => document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-xs px-6 py-3"
            >
              Book Now
            </AnimatedButton>
          </div>

          {/* Mobile Hamburger */}
          <motion.button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <RiCloseLine size={26} /> : <RiMenu3Line size={26} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="fixed inset-y-0 right-0 z-40 w-80 glass-strong border-l border-[rgba(212,175,55,0.2)] flex flex-col pt-24 px-8 pb-8 gap-2 lg:hidden"
          >
            {navLinks.map(({ href, label }, i) => (
              <motion.a
                key={href}
                href={href}
                onClick={() => handleLinkClick(href)}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className={`flex items-center gap-3 text-lg font-medium py-4 border-b border-white/5 transition-colors ${activeLink === href ? 'text-[#D4AF37]' : 'text-[#94A3B8] hover:text-white'
                  }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] flex-shrink-0" />
                {label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-6"
            >
              <AnimatedButton
                variant="gold"
                className="w-full text-sm"
                onClick={() => {
                  setMenuOpen(false);
                  document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book Now
              </AnimatedButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
