import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { RiAddLine, RiSubtractLine } from 'react-icons/ri';

const faqs = [
  {
    q: 'What documents do I need to rent a car with PrimeDrive?',
    a: "You will need a valid driving licence (held for at least 2 years), a government-issued photo ID or passport, and a credit card in the primary driver's name. International licences are accepted with a valid passport.",
  },
  {
    q: 'Is insurance included in the rental price?',
    a: 'Yes. All PrimeDrive rentals include comprehensive insurance covering collision, theft, and third-party liability. An optional PrimeCare+ package is available for zero-excess coverage and additional benefits.',
  },
  {
    q: 'Can I have the car delivered to me?',
    a: 'Absolutely. We offer complimentary delivery within the city and airport transfers for bookings over $1,000. For deliveries outside the city, a nominal delivery fee applies based on distance.',
  },
  {
    q: 'What is the minimum rental period?',
    a: 'The minimum rental period is 24 hours for most vehicles. For ultra-luxury cars (Rolls-Royce, Bentley), the minimum is 2 days. Long-term rentals (7+ days) receive significant discounts.',
  },
  {
    q: 'What happens if I return the car late?',
    a: 'A grace period of 30 minutes applies. After that, a half-day rate is charged for up to 3 hours, and a full day rate thereafter. We recommend contacting us if you anticipate a delay.',
  },
  {
    q: 'Can I cancel or modify my booking?',
    a: 'Bookings can be cancelled free of charge up to 48 hours before pickup. Cancellations within 24 hours incur a 50% fee. Modifications (date changes, vehicle swaps) can be made up to 12 hours before pickup subject to availability.',
  },
  {
    q: 'Are there any mileage restrictions?',
    a: 'Daily rentals include 200 km per day. Additional kilometres are charged at $0.50/km for sports cars and $1.00/km for ultra-luxury vehicles. Unlimited mileage packages are available for weekly rentals.',
  },
  {
    q: 'What age do I need to be to rent a car?',
    a: 'The minimum age is 21 years for standard vehicles. For exotic supercars and ultra-luxury vehicles, the minimum age is 25. A young driver surcharge applies to drivers under 25.',
  },
];

function FAQItem({ question, answer, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className={`glass-card overflow-hidden transition-all duration-300 ${open ? 'border-[rgba(212,175,55,0.35)]' : ''}`}
    >
      <button
        id={`faq-btn-${index}`}
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left gap-4 group"
      >
        <span className="text-sm md:text-base font-medium text-white group-hover:text-[#D4AF37] transition-colors">
          {question}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-sm transition-colors ${
            open
              ? 'border-[#D4AF37] text-[#D4AF37] bg-[rgba(212,175,55,0.1)]'
              : 'border-white/20 text-muted'
          }`}
        >
          <RiAddLine />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-answer-${index}`}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="px-6 pb-6 pt-0">
              <div className="w-full h-px bg-gradient-to-r from-[rgba(212,175,55,0.3)] to-transparent mb-4" />
              <p className="text-sm text-muted leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0A0F1E 0%, #0F172A 100%)' }}
    >
      <div className="container-luxury">
        <SectionHeader
          tag="FAQ"
          title="Frequently Asked"
          titleAccent="Questions"
          subtitle="Everything you need to know before you drive. Can't find your answer? Contact our concierge team."
        />

        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {faqs.map((item, i) => (
            <FAQItem key={i} question={item.q} answer={item.a} index={i} />
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="text-muted text-sm mb-4">Still have questions?</p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-outline text-xs px-8 py-3"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contact Our Concierge
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
