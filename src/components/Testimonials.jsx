import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';
import { RiStarFill, RiDoubleQuotesL } from 'react-icons/ri';
import SectionHeader from './ui/SectionHeader';

const testimonials = [
  {
    id: 1,
    name: 'Chaudhry Pappu',
    role: 'Professional Baraat Organizer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
    rating: 5,
    car: 'Toyota Corolla',
    text: "Booked a Corolla for my cousin's wedding. The car was cleaner than the groom's sherwani. Delivery was right on time and everyone thought I owned it. 10/10—my rishta value definitely increased.",
  },
  {
    id: 2,
    name: 'Engineer Shani Butt',
    role: 'Civil Engineer',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80',
    rating: 5,
    car: 'Honda Civic',
    text: "Needed a car for a Murree trip. PrimeDrive delivered exactly on time. The AC worked better than my office's AC. Family was happy and my wallet survived.",
  },
  {
    id: 3,
    name: 'Mian Burger Khan',
    role: 'Food Vlogger',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&q=80',
    rating: 5,
    car: 'Honda Civic',
    text: "Rented a Civic for food hunting across Islamabad. Smooth drive, zero issues, and enough boot space for all the shawarma I bought. Highly recommended!",
  },
  {
    id: 4,
    name: 'Aslam Battery Wala',
    role: 'Shop Owner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    rating: 5,
    car: 'Suzuki Cultus',
    text: "Thought the rental process would be complicated, but it was easier than convincing customers that batteries don't last forever. Great experience from start to finish.",
  },
  {
    id: 5,
    name: 'Haji Bluetooth',
    role: 'Businessman',
    image: 'https://images.unsplash.com/photo-1542596594-649edbc13630?w=150&q=80',
    rating: 5,
    car: 'Toyota Land Cruiser',
    text: "Booked online in minutes. The car arrived spotless. Even my neighbors started asking if I had bought a new car. PrimeDrive made me look rich for a day.",
  },
  {
    id: 6,
    name: 'Professor Chaiwala',
    role: 'Tea Enthusiast',
    image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=150&q=80',
    rating: 5,
    car: 'Toyota Yaris',
    text: "Drove from Islamabad to Nathia Gali without a single problem. Comfortable ride and great mileage. Only complaint? My friends now expect me to drive everywhere.",
  },
  {
    id: 7,
    name: 'Shehzada Gujjar',
    role: 'Fitness Coach',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=150&q=80',
    rating: 5,
    car: 'Hyundai Tucson',
    text: "The booking process was smoother than my gym excuses. Friendly staff, excellent condition, and fair pricing. I'll definitely rent again.",
  },
  {
    id: 8,
    name: 'Malik TikToki',
    role: 'Content Creator',
    image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&q=80',
    rating: 5,
    car: 'Kia Sportage',
    text: "Needed a stylish car for a reel but ended up making great memories instead. Clean interior, excellent service, and even my followers thought the car was mine.",
  }
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0F172A 0%, #111827 100%)' }}
    >
      <div className="container-luxury">
        <SectionHeader
          tag="Testimonials"
          title="What Our"
          titleAccent="Clients Say"
          subtitle="Real stories from real clients who experienced the PrimeDrive difference."
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="px-4 sm:px-8"
      >
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640:  { slidesPerView: 1.5 },
            900:  { slidesPerView: 2.2 },
            1200: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true, el: '.testimonials-pagination' }}
          loop
          grabCursor
          className="pb-14"
          style={{ paddingLeft: '1rem', paddingRight: '1rem' }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <motion.div
                whileHover={{ y: -6, borderColor: 'rgba(212,175,55,0.4)' }}
                transition={{ duration: 0.3 }}
                className="glass-card p-7 h-full flex flex-col"
              >
                {/* Quote icon */}
                <RiDoubleQuotesL className="text-gold/30 text-4xl mb-4" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <RiStarFill key={i} className="text-gold" size={14} />
                  ))}
                </div>

                {/* Car rented */}
                <span className="text-[10px] text-gold font-semibold tracking-[0.2em] uppercase mb-3">
                  {t.car}
                </span>

                {/* Review text */}
                <p className="text-sm text-muted leading-relaxed flex-1 italic">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/5">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[rgba(212,175,55,0.3)]"
                    loading="lazy"
                  />
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="testimonials-pagination flex justify-center gap-2 mt-2" />
      </motion.div>
    </section>
  );
}
