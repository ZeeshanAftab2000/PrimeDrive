import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import {
  RiMapPin2Line, RiPhoneLine, RiMailLine,
  RiInstagramLine, RiTwitterXLine, RiFacebookBoxLine,
  RiWhatsappLine, RiSendPlaneLine,
} from 'react-icons/ri';

const contactInfo = [
  { icon: <RiPhoneLine size={20} />, label: 'Phone', value: '+1 (800) PRIME-DR', href: 'tel:+18007746337' },
  { icon: <RiMailLine size={20} />, label: 'Email', value: 'zeddy@primedrive.com', href: 'mailto:concierge@primedrive.com' },
  { icon: <RiMapPin2Line size={20} />, label: 'HQ', value: 'Nala Lai, Rwp', href: '#' },
];

const socials = [
  { icon: <RiInstagramLine size={20} />, label: 'Instagram', href: '#' },
  { icon: <RiTwitterXLine size={20} />, label: 'Twitter', href: '#' },
  { icon: <RiFacebookBoxLine size={20} />, label: 'Facebook', href: '#' },
  { icon: <RiWhatsappLine size={20} />, label: 'WhatsApp', href: '#' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass =
    'w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-[rgba(212,175,55,0.5)] focus:bg-white/8 transition-all duration-300';

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0F172A 0%, #111827 100%)' }}
    >
      <div className="container-luxury">
        <SectionHeader
          tag="Contact Us"
          title="Get In"
          titleAccent="Touch"
          subtitle="Ready to experience the extraordinary? Our concierge team responds within 30 minutes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Left — Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {/* Contact info cards */}
            {contactInfo.map(({ icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="glass-card p-5 flex items-start gap-4 group hover:border-[rgba(212,175,55,0.4)] transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.2)] flex items-center justify-center text-gold group-hover:bg-[rgba(212,175,55,0.2)] transition-colors flex-shrink-0">
                  {icon}
                </div>
                <div>
                  <div className="text-[10px] text-gold font-semibold tracking-[0.2em] uppercase mb-1">{label}</div>
                  <div className="text-sm text-white/80">{value}</div>
                </div>
              </a>
            ))}

            {/* Socials */}
            <div className="glass-card p-5">
              <p className="text-xs text-muted tracking-wider uppercase mb-4 font-semibold">Follow Us</p>
              <div className="flex gap-3">
                {socials.map(({ icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 glass rounded-full flex items-center justify-center text-muted hover:text-gold hover:border-[rgba(212,175,55,0.4)] transition-colors"
                  >
                    {icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="map-placeholder relative overflow-hidden rounded-2xl">
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)' }}
              />
              {/* Fake map grid */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                }}
              />
              <div className="relative z-10 flex flex-col items-center justify-center py-14 px-6 text-center">
                <RiMapPin2Line className="text-gold text-4xl mb-3" />
                <p className="text-sm font-semibold text-white mb-1">Shandar Showroom</p>
                <p className="text-xs text-muted">Nala Lai Rawalpindi</p>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="mt-4 btn-outline text-xs px-5 py-2"
                >
                  Get Directions
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-xl font-semibold mb-2">Send a Message</h3>
              <p className="text-sm text-muted mb-7">Our team will respond within 30 minutes during business hours.</p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-muted mb-1.5 tracking-wide">Full Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Alexander Thornton"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs text-muted mb-1.5 tracking-wide">Email Address *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs text-muted mb-1.5 tracking-wide">Phone Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-service" className="block text-xs text-muted mb-1.5 tracking-wide">Service</label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                      style={{ colorScheme: 'dark' }}
                    >
                      <option value="" disabled>Select a service</option>
                      <option>Self-Drive Rental</option>
                      <option>Luxury Chauffeur</option>
                      <option>Airport Transfer</option>
                      <option>Corporate Rental</option>
                      <option>Wedding Rental</option>
                      <option>Long-Term Rental</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs text-muted mb-1.5 tracking-wide">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your requirements — preferred car, dates, special requests..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-gold w-full flex items-center justify-center gap-2 text-xs py-4 mt-2"
                >
                  {submitted ? (
                    <span className="flex items-center gap-2">
                      ✓ Message Sent! We'll respond shortly.
                    </span>
                  ) : (
                    <>
                      <RiSendPlaneLine size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
