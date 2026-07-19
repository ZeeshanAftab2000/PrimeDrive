import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import {
  RiUser3Line, RiFlightTakeoffLine, RiBriefcaseLine,
  RiHeartLine, RiDriveLine, RiTimeLine,
} from 'react-icons/ri';

const services = [
  {
    id: 1,
    icon: <RiUser3Line size={32} />,
    title: 'Luxury Chauffeur',
    desc: 'Professional, uniformed chauffeurs trained in defensive driving and client discretion. Available 24/7.',
    price: 'From $150/hr',
    color: 'from-amber-500/10 to-amber-600/5',
  },
  {
    id: 2,
    icon: <RiFlightTakeoffLine size={32} />,
    title: 'Airport Transfer',
    desc: 'Seamless door-to-door airport pickup and drop-off. Flight tracking, meet & greet included.',
    price: 'From $250',
    color: 'from-blue-500/10 to-blue-600/5',
  },
  {
    id: 3,
    icon: <RiBriefcaseLine size={32} />,
    title: 'Corporate Rentals',
    desc: 'Tailored packages for businesses — fleet billing, dedicated account manager, and priority booking.',
    price: 'Custom Quote',
    color: 'from-purple-500/10 to-purple-600/5',
  },
  {
    id: 4,
    icon: <RiHeartLine size={32} />,
    title: 'Wedding Rentals',
    desc: 'Make your special day unforgettable. Decorated vehicles, red carpet treatment, and more.',
    price: 'From $800/day',
    color: 'from-rose-500/10 to-rose-600/5',
  },
  {
    id: 5,
    icon: <RiDriveLine size={32} />,
    title: 'Self-Drive',
    desc: 'Take the wheel yourself. Flexible pickup locations, GPS included, and round-the-clock roadside support.',
    price: 'From $400/day',
    color: 'from-green-500/10 to-green-600/5',
  },
  {
    id: 6,
    icon: <RiTimeLine size={32} />,
    title: 'Long-Term Rental',
    desc: 'Weekly and monthly rates with exclusive discounts. Swap cars anytime — variety without commitment.',
    price: 'Save up to 40%',
    color: 'from-orange-500/10 to-orange-600/5',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden:  { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #111827 0%, #0F172A 100%)' }}
    >
      <div className="container-luxury">
        <SectionHeader
          tag="Our Services"
          title="Tailored"
          titleAccent="Experiences"
          subtitle="From daily self-drive adventures to full-service chauffeur experiences — we craft every journey to perfection."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className={`glass-card p-7 group relative overflow-hidden`}
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`}
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.5 }}
                  className="text-gold mb-5 inline-block"
                >
                  {service.icon}
                </motion.div>

                <h3 className="text-lg font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-5">{service.desc}</p>

                {/* Price tag */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-sm font-bold gradient-text">{service.price}</span>
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="text-xs text-gold hover:text-white transition-colors font-medium flex items-center gap-1"
                  >
                    Learn more →
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
