import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { RiCarLine, RiCalendarLine, RiCheckboxCircleLine, RiMapPin2Line } from 'react-icons/ri';

const steps = [
  {
    id: 1,
    icon: <RiCarLine size={28} />,
    title: 'Choose Your Car',
    desc: 'Browse our exclusive fleet and select the vehicle that matches your style, needs, and occasion.',
  },
  {
    id: 2,
    icon: <RiCalendarLine size={28} />,
    title: 'Select Date & Location',
    desc: 'Pick your rental dates, pickup time, and preferred delivery location — we come to you.',
  },
  {
    id: 3,
    icon: <RiCheckboxCircleLine size={28} />,
    title: 'Confirm Booking',
    desc: 'Review your booking details, complete a quick identity verification, and receive instant confirmation.',
  },
  {
    id: 4,
    icon: <RiMapPin2Line size={28} />,
    title: 'Enjoy Your Ride',
    desc: 'Your car arrives impeccably prepared. Turn the key and experience the extraordinary.',
  },
];

export default function BookingProcess() {
  return (
    <section
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #111827 0%, #0A0F1E 100%)' }}
    >
      <div className="container-luxury">
        <SectionHeader
          tag="How It Works"
          title="Book in"
          titleAccent="4 Simple Steps"
          subtitle="Renting your dream car with PrimeDrive is effortless. Here's all it takes."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.3)] to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] }}
                className="flex flex-col items-center text-center group"
              >
                {/* Circle + icon */}
                <div className="relative mb-6">
                  {/* Glow ring */}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.4), transparent)', filter: 'blur(8px)' }}
                  />
                  <div className="relative w-[88px] h-[88px] rounded-full bg-gradient-to-br from-[rgba(212,175,55,0.15)] to-[rgba(212,175,55,0.05)] border border-[rgba(212,175,55,0.35)] flex items-center justify-center text-gold group-hover:bg-[rgba(212,175,55,0.2)] group-hover:border-[#D4AF37] transition-all duration-400">
                    {step.icon}
                    {/* Step number badge */}
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B7520] text-black text-[10px] font-black flex items-center justify-center">
                      {step.id}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-muted leading-relaxed max-w-[200px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA under steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center mt-14"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-gold text-xs px-10 py-4"
            onClick={() => document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
