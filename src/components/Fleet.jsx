import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fleetData, categoryFilters } from '../data/fleets';
import SectionHeader from './ui/SectionHeader';
import {
  RiStarFill, RiHeartLine, RiHeartFill,
  RiGasStationLine, RiSpeedUpLine, RiUserLine,
  RiSettings3Line, RiArrowRightLine,
} from 'react-icons/ri';

/* ─── Card styles ─────────────────────────────────────────────── */
const cardBase = {
  background: 'rgba(17, 24, 39, 0.8)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  border: '1px solid rgba(212, 175, 55, 0.12)',
  borderRadius: '16px',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
};

/* ─── Spec Pill ───────────────────────────────────────────────── */
function SpecPill({ icon, label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '6px',
      background: 'rgba(255,255,255,0.05)', borderRadius: '8px',
      padding: '6px 10px',
    }}>
      <span style={{ color: '#D4AF37', fontSize: '14px', lineHeight: 1, display: 'flex' }}>{icon}</span>
      <span style={{ fontSize: '11px', color: '#94A3B8', whiteSpace: 'nowrap' }}>{label}</span>
    </div>
  );
}

/* ─── Single Car Card ─────────────────────────────────────────── */
function CarCard({ car, index }) {
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.4, 0, 0.2, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        ...cardBase,
        border: hovered
          ? '1px solid rgba(212, 175, 55, 0.4)'
          : '1px solid rgba(212, 175, 55, 0.12)',
        boxShadow: hovered
          ? '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(212,175,55,0.1)'
          : '0 4px 20px rgba(0,0,0,0.3)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'border 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
      }}
    >
      {/* ── Image ─────────────────────────────────────────────── */}
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden', background: 'linear-gradient(135deg, #111827, #0a0f1e)' }}>

        {/* Availability */}
        <div style={{
          position: 'absolute', top: '10px', left: '10px', zIndex: 10,
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '4px 10px', borderRadius: '20px', fontSize: '10px',
          fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
          backdropFilter: 'blur(8px)',
          background: car.available ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
          color: car.available ? '#4ade80' : '#f87171',
          border: car.available ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(239,68,68,0.3)',
        }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: car.available ? '#4ade80' : '#f87171',
            boxShadow: car.available ? '0 0 6px #4ade80' : 'none',
          }} />
          {car.available ? 'Available' : 'Booked'}
        </div>

        {/* Badge */}
        {car.badge && (
          <div style={{
            position: 'absolute', top: '10px', right: '42px', zIndex: 10,
            padding: '4px 10px', borderRadius: '3px', fontSize: '10px',
            fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase',
            background: 'linear-gradient(135deg, #D4AF37, #8B7520)', color: '#000',
          }}>
            {car.badge}
          </div>
        )}

        {/* Heart */}
        <button
          aria-label="Toggle favourite"
          onClick={() => setLiked(!liked)}
          style={{
            position: 'absolute', top: '10px', right: '10px', zIndex: 10,
            width: '32px', height: '32px', borderRadius: '50%',
            background: 'rgba(15,23,42,0.7)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'transform 0.2s',
          }}
        >
          {liked
            ? <RiHeartFill style={{ color: '#ef4444', fontSize: '14px' }} />
            : <RiHeartLine style={{ color: '#94a3b8', fontSize: '14px' }} />
          }
        </button>

        {/* Image */}
        <motion.img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          loading="lazy"
        />

        {/* Gold shimmer on hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(120deg, transparent 30%, rgba(212,175,55,0.07) 50%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Bottom fade */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '70px',
          background: 'linear-gradient(to top, #111827, transparent)',
          pointerEvents: 'none',
        }} />
      </div>

      {/* ── Content ───────────────────────────────────────────── */}
      <div style={{ flex: 1, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>

        {/* Brand / Model / Rating */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
          <div>
            <p style={{ fontSize: '10px', color: '#D4AF37', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '3px' }}>
              {car.brand}
            </p>
            <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
              {car.model}
            </h3>
            <p style={{ fontSize: '11px', color: '#64748b', marginTop: '3px' }}>
              {car.year} · {car.category}
            </p>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', justifyContent: 'flex-end' }}>
              <RiStarFill style={{ color: '#D4AF37', fontSize: '12px' }} />
              <span style={{ fontWeight: 700, fontSize: '13px', color: '#fff' }}>{car.rating}</span>
            </div>
            <span style={{ fontSize: '10px', color: '#64748b' }}>({car.reviews})</span>
          </div>
        </div>

        {/* Specs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          <SpecPill icon={<RiSpeedUpLine />}    label={`${car.topSpeed} km/h`} />
          <SpecPill icon={<RiSettings3Line />}  label={car.transmission} />
          <SpecPill icon={<RiGasStationLine />} label={car.fuel} />
          <SpecPill icon={<RiUserLine />}       label={`${car.seats} Seats`} />
        </div>

        {/* HP divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(212,175,55,0.25))' }} />
          <span style={{ fontSize: '11px', color: '#D4AF37', fontWeight: 700, letterSpacing: '0.1em' }}>
            {car.horsepower} HP
          </span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(212,175,55,0.25))' }} />
        </div>

        {/* Price + Button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            <span style={{
              fontSize: '22px', fontWeight: 800,
              background: 'linear-gradient(135deg, #D4AF37, #F5E27D, #B8962E)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              ${car.dailyPrice.toLocaleString()}
            </span>
            <span style={{ fontSize: '11px', color: '#64748b', marginLeft: '2px' }}>/day</span>
          </div>

          <motion.button
            whileHover={{ scale: car.available ? 1.06 : 1 }}
            whileTap={{ scale: car.available ? 0.94 : 1 }}
            disabled={!car.available}
            style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              padding: '9px 16px', borderRadius: '6px',
              fontSize: '11px', fontWeight: 800, letterSpacing: '0.1em',
              textTransform: 'uppercase', border: 'none', cursor: car.available ? 'pointer' : 'not-allowed',
              background: car.available
                ? 'linear-gradient(135deg, #D4AF37, #B8962E)'
                : 'rgba(255,255,255,0.06)',
              color: car.available ? '#0F172A' : '#475569',
              transition: 'box-shadow 0.2s ease',
              boxShadow: hovered && car.available ? '0 4px 20px rgba(212,175,55,0.35)' : 'none',
            }}
          >
            {car.available ? (
              <><span>Book Now</span><RiArrowRightLine style={{ fontSize: '13px' }} /></>
            ) : 'Unavailable'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Fleet Section ───────────────────────────────────────────── */
export default function Fleet() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? fleetData
    : fleetData.filter(c => c.category === activeFilter);

  return (
    <section
      id="fleet"
      style={{
        padding: '7rem 0',
        background: 'linear-gradient(180deg, #0F172A 0%, #0d1424 50%, #0F172A 100%)',
        position: 'relative',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)',
      }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
        <SectionHeader
          tag="Our Fleet"
          title="Handpicked"
          titleAccent="Luxury Cars"
          subtitle="Every vehicle is meticulously maintained, fully insured, and ready to deliver an unforgettable driving experience."
        />

        {/* ── Category Filters ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '48px' }}
        >
          {categoryFilters.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  padding: '8px 20px', borderRadius: '999px',
                  fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em',
                  textTransform: 'uppercase', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  background: isActive
                    ? 'linear-gradient(135deg, #D4AF37, #B8962E)'
                    : 'rgba(15,23,42,0.6)',
                  color: isActive ? '#0F172A' : '#94A3B8',
                  border: isActive ? 'none' : '1px solid rgba(212,175,55,0.2)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                {cat}
              </motion.button>
            );
          })}
        </motion.div>

        {/* ── Grid ──────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {filtered.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── View All CTA ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ display: 'flex', justifyContent: 'center', marginTop: '56px' }}
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(212,175,55,0.2)' }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '14px 36px', borderRadius: '4px',
              fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em',
              textTransform: 'uppercase', cursor: 'pointer',
              background: 'transparent',
              color: '#D4AF37',
              border: '1px solid #D4AF37',
              transition: 'all 0.3s ease',
            }}
          >
            View All {fleetData.length} Cars <RiArrowRightLine />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
