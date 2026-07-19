import { motion } from 'framer-motion';
import { useMouseParallax } from '../hooks/useMouseParallax';
import { RiArrowRightLine, RiSteeringFill } from 'react-icons/ri';

/* ─── Particles ───────────────────────────────────────────────── */
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: 20 + Math.random() * 65,
  size: 2 + Math.random() * 4,
  delay: Math.random() * 5,
  dur: 4 + Math.random() * 4,
}));

function Particle({ x, y, size, delay, dur }) {
  return (
    <motion.div
      style={{
        position: 'absolute', left: `${x}%`, top: `${y}%`,
        width: size, height: size, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,175,55,0.8), transparent 70%)',
        pointerEvents: 'none',
      }}
      animate={{ y: [0, -100, 0], opacity: [0, 0.7, 0], scale: [0.5, 1, 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

/* ─── Stat Chip ───────────────────────────────────────────────── */
function StatChip({ value, label }) {
  return (
    <div style={{ textAlign: 'center', padding: '0 4px' }}>
      <div style={{
        fontSize: '22px', fontWeight: 900, lineHeight: 1,
        background: 'linear-gradient(135deg, #D4AF37, #F5E27D, #B8962E)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
      }}>{value}</div>
      <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '4px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        {label}
      </div>
    </div>
  );
}

/* ─── Hero ────────────────────────────────────────────────────── */
export default function Hero() {
  const parallax = useMouseParallax(0.016);

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: '#0A0F1E',
      }}
    >
      {/* ── Background Image Layer ──────────────────────── */}
      <motion.div
        style={{
          position: 'absolute', inset: -30, zIndex: 0,
          transform: `translate(${parallax.x * 0.03}px, ${parallax.y * 0.03}px)`,
        }}
      >
        <img 
          src="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=2500"
          alt="Luxury Car Background"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* Dark overlay to ensure text legibility */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,15,30,0.6) 0%, rgba(10,15,30,0.4) 40%, rgba(10,15,30,1) 100%)',
        }} />
      </motion.div>

      {/* ── Background Layers ─────────────────────────────── */}
      {/* Gold left orb */}
      <div style={{
        position: 'absolute', left: '-200px', top: '20%',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,175,55,0.09) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />
      {/* Blue right orb */}
      <div style={{
        position: 'absolute', right: '-200px', bottom: '15%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.04,
        backgroundImage: `
          linear-gradient(rgba(212,175,55,1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)
        `,
        backgroundSize: '64px 64px',
      }} />

      {/* Particles */}
      {PARTICLES.map(p => <Particle key={p.id} {...p} />)}

      {/* ── Content ───────────────────────────────────────── */}
      <div style={{
        maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem',
        position: 'relative', zIndex: 10,
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
        paddingTop: '90px',
      }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(16px)',
            border: '1px solid rgba(212,175,55,0.2)', borderRadius: '999px',
            padding: '8px 18px', marginBottom: '32px',
          }}
        >
          <RiSteeringFill style={{ color: '#D4AF37', fontSize: '14px' }} />
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#D4AF37' }}>
            Premium Luxury Car Rental
          </span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', display: 'inline-block' }} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(3rem, 9vw, 7rem)',
            fontWeight: 300, lineHeight: 1.05,
            letterSpacing: '-0.02em', color: '#fff',
            maxWidth: '900px',
          }}
        >
          Drive{' '}
          <em style={{
            fontStyle: 'normal',
            background: 'linear-gradient(135deg, #D4AF37 0%, #F5E27D 40%, #B8962E 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>Beyond</em>
          <br />Expectations
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          style={{ marginTop: '24px', fontSize: '1.05rem', color: '#94A3B8', maxWidth: '480px', lineHeight: 1.7 }}
        >
          Experience the pinnacle of automotive excellence. From Ferrari to Rolls-Royce —
          curated for those who demand the extraordinary.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center', marginTop: '40px' }}
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(212,175,55,0.4)' }}
            whileTap={{ scale: 0.96 }}
            onClick={() => document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '16px 36px', borderRadius: '4px',
              fontSize: '12px', fontWeight: 800, letterSpacing: '0.12em',
              textTransform: 'uppercase', cursor: 'pointer', border: 'none',
              background: 'linear-gradient(135deg, #D4AF37, #B8962E)',
              color: '#0F172A',
            }}
          >
            <RiArrowRightLine style={{ fontSize: '16px' }} />
            Rent Now
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, background: 'rgba(212,175,55,0.12)', borderColor: '#F5E27D', color: '#F5E27D' }}
            whileTap={{ scale: 0.96 }}
            onClick={() => document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '16px 36px', borderRadius: '4px',
              fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em',
              textTransform: 'uppercase', cursor: 'pointer',
              background: 'transparent', color: '#D4AF37',
              border: '1px solid #D4AF37', transition: 'all 0.3s ease',
            }}
          >
            Explore Fleet
          </motion.button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          style={{
            marginTop: '80px',
            display: 'flex', flexWrap: 'wrap', alignItems: 'center',
            justifyContent: 'center', gap: '0',
            background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(16px)',
            border: '1px solid rgba(212,175,55,0.15)', borderRadius: '16px',
            padding: '20px 32px',
          }}
        >
          {[
            { value: '200+', label: 'Luxury Cars' },
            { value: '50K+', label: 'Happy Clients' },
            { value: '30+', label: 'Cities' },
            { value: '4.9★', label: 'Avg Rating' },
          ].map(({ value, label }, i, arr) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
              <StatChip value={value} label={label} />
              {i < arr.length - 1 && (
                <div style={{ width: '1px', height: '36px', background: 'rgba(212,175,55,0.15)', margin: '0 24px' }} />
              )}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll Indicator ──────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' })}
        style={{
          position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          cursor: 'pointer',
        }}
      >
        <span style={{ fontSize: '9px', color: '#64748b', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{
          width: '22px', height: '36px',
          border: '1px solid rgba(212,175,55,0.35)', borderRadius: '12px',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '6px',
        }}>
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: '4px', height: '8px', borderRadius: '2px', background: '#D4AF37' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
