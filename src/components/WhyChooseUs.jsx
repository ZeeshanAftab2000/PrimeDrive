import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import {
  RiCustomerServiceLine, RiCarLine, RiMoneyDollarCircleLine,
  RiShieldCheckLine, RiCalendarCheckLine, RiAwardLine,
} from 'react-icons/ri';

const reasons = [
  {
    id: 1,
    icon: <RiCustomerServiceLine size={28} />,
    title: '24/7 Concierge Support',
    desc: 'Our dedicated team is available around the clock to assist you with anything — from booking changes to roadside assistance.',
  },
  {
    id: 2,
    icon: <RiCarLine size={28} />,
    title: 'Exclusive Luxury Fleet',
    desc: 'Handpicked selection of exotic, sports, and ultra-luxury vehicles — all maintained to showroom standards.',
  },
  {
    id: 3,
    icon: <RiMoneyDollarCircleLine size={28} />,
    title: 'Transparent Pricing',
    desc: 'No hidden fees, no surprises. What you see is what you pay — with flexible payment options available.',
  },
  {
    id: 4,
    icon: <RiShieldCheckLine size={28} />,
    title: 'Fully Verified Cars',
    desc: 'Every vehicle undergoes rigorous multi-point inspection before each rental. Your safety is our top priority.',
  },
  {
    id: 5,
    icon: <RiCalendarCheckLine size={28} />,
    title: 'Seamless Booking',
    desc: 'Reserve your dream car in under 3 minutes — online or via our concierge. Instant confirmation guaranteed.',
  },
  {
    id: 6,
    icon: <RiAwardLine size={28} />,
    title: 'Premium Insurance',
    desc: 'Comprehensive coverage included with every rental. Drive with confidence knowing you are fully protected.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } },
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)' }}
    >
      <div className="container-luxury">
        <SectionHeader
          tag="Why Choose Us"
          title="The PrimeDrive"
          titleAccent="Advantage"
          subtitle="We don't just rent cars — we deliver experiences that stay with you forever."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="glass-card p-7 group cursor-default"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.2)] flex items-center justify-center text-gold mb-5 group-hover:bg-[rgba(212,175,55,0.18)] group-hover:scale-110 transition-all duration-300">
                {item.icon}
              </div>

              {/* Number */}
              <div className="text-[10px] font-bold tracking-[0.25em] text-[rgba(212,175,55,0.4)] uppercase mb-2">
                0{item.id}
              </div>

              <h3 className="text-lg font-semibold text-white mb-3 leading-snug">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{item.desc}</p>

              {/* Bottom accent line */}
              <div className="mt-5 w-0 h-px bg-gradient-to-r from-[#D4AF37] to-transparent group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
