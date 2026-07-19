import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useCounter } from '../hooks/useCounter';

const stats = [
  { target: 200,  suffix: '+',  label: 'Luxury Cars',       desc: 'In our curated fleet' },
  { target: 50000,suffix: '+',  label: 'Happy Clients',     desc: 'Across 30+ cities' },
  { target: 30,   suffix: '+',  label: 'Cities',            desc: 'Worldwide coverage' },
  { target: 98,   suffix: '%',  label: 'Satisfaction Rate', desc: 'Client happiness score' },
  { target: 12,   suffix: '',   label: 'Years Experience',  desc: 'Of luxury rental expertise' },
];

function StatItem({ target, suffix, label, desc, index, isActive }) {
  const count = useCounter(target, 2200, isActive);

  const display = target >= 1000
    ? `${(count / 1000).toFixed(count >= 1000 ? 0 : 1)}K`
    : count;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isActive ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.4, 0, 0.2, 1] }}
      className="flex flex-col items-center text-center group"
    >
      {/* Number */}
      <div className="text-4xl md:text-5xl lg:text-6xl font-black gradient-text leading-none tabular-nums">
        {display}{suffix}
      </div>

      {/* Divider */}
      <div className="w-8 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-3 group-hover:w-16 transition-all duration-500" />

      <div className="text-sm font-semibold text-white tracking-wide">{label}</div>
      <div className="text-xs text-muted mt-1">{desc}</div>
    </motion.div>
  );
}

export default function Stats() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0F172A 0%, #111827 50%, #0A0F1E 100%)' }}
    >
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-40" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-40" />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%)' }}
      />

      <div className="container-luxury">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-4">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
            By The Numbers
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-light mt-3"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Trusted by <em className="gradient-text not-italic">Thousands</em>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} index={i} isActive={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
