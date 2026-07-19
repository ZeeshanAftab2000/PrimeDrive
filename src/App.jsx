import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar         from './components/Navbar';
import Hero           from './components/Hero';
import Fleet          from './components/Fleet';
import FeaturedSlider from './components/FeaturedSlider';
import WhyChooseUs    from './components/WhyChooseUs';
import Stats          from './components/Stats';
import Services       from './components/Services';
import Testimonials   from './components/Testimonials';
import BookingProcess from './components/BookingProcess';
import FAQ            from './components/FAQ';
import Contact        from './components/Contact';
import Footer         from './components/Footer';

export default function App() {
  // Prevent flash of unstyled content
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <Navbar />
        <main>
          <Hero />
          <Fleet />
          <FeaturedSlider />
          <WhyChooseUs />
          <Stats />
          <Services />
          <Testimonials />
          <BookingProcess />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </AnimatePresence>
  );
}
