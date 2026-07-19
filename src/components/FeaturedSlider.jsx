import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { featuredCars } from '../data/fleets';
import SectionHeader from './ui/SectionHeader';
import { RiArrowLeftLine, RiArrowRightLine, RiStarFill } from 'react-icons/ri';

export default function FeaturedSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section
      id="featured"
      className="section-padding overflow-hidden relative"
      style={{ background: 'linear-gradient(180deg, #111827 0%, #0A0F1E 100%)' }}
    >
      {/* Gold glow accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-1 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', opacity: 0.4 }}
      />

      <div className="container-luxury">
        <SectionHeader
          tag="Featured"
          title="Editor's"
          titleAccent="Top Picks"
          subtitle="Personally curated by our team — the finest machines that define automotive excellence."
        />
      </div>

      {/* Slider */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <Swiper
          modules={[Autoplay, EffectCoverflow, Pagination, Navigation]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          coverflowEffect={{ rotate: 20, stretch: 0, depth: 200, modifier: 1.5, slideShadows: false }}
          autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true, el: '.featured-pagination' }}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          loop
          className="py-12"
        >
          {featuredCars.map((car) => (
            <SwiperSlide
              key={car.id}
              style={{ width: '340px', maxWidth: '90vw' }}
            >
              {({ isActive }) => (
                <motion.div
                  animate={{ scale: isActive ? 1 : 0.88, opacity: isActive ? 1 : 0.6 }}
                  transition={{ duration: 0.5 }}
                  className="glass-card overflow-hidden h-full"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />

                    {/* Badge */}
                    <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-[#D4AF37] to-[#8B7520] text-black text-[10px] font-bold tracking-wider uppercase rounded-sm">
                      {car.badge}
                    </div>

                    {/* Category pill */}
                    <div className="absolute top-3 right-3 glass px-2.5 py-1 rounded-full text-[10px] text-gold font-semibold uppercase tracking-wider">
                      {car.category}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <p className="text-[11px] text-gold font-semibold tracking-[0.15em] uppercase mb-1">{car.brand}</p>
                    <h3 className="text-xl font-bold mb-2">{car.model}</h3>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <RiStarFill
                          key={i}
                          className={i < Math.floor(car.rating) ? 'text-gold' : 'text-white/20'}
                          size={14}
                        />
                      ))}
                      <span className="text-xs text-muted ml-1">({car.reviews} reviews)</span>
                    </div>

                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-2 mb-5">
                      {[
                        { label: 'HP', value: car.horsepower },
                        { label: 'km/h', value: car.topSpeed },
                        { label: 'Seats', value: car.seats },
                      ].map(({ label, value }) => (
                        <div key={label} className="text-center bg-white/5 rounded-lg p-2">
                          <div className="text-sm font-bold gradient-text">{value}</div>
                          <div className="text-[10px] text-muted uppercase tracking-wider">{label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold gradient-text">${car.dailyPrice.toLocaleString()}</span>
                        <span className="text-xs text-muted">/day</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        className="btn-gold text-xs px-5 py-2.5"
                      >
                        Book Now
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom nav buttons */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button
            ref={prevRef}
            aria-label="Previous slide"
            className="w-11 h-11 glass rounded-full flex items-center justify-center text-gold hover:bg-[rgba(212,175,55,0.15)] transition-colors"
          >
            <RiArrowLeftLine size={18} />
          </button>
          <div className="featured-pagination flex gap-2" />
          <button
            ref={nextRef}
            aria-label="Next slide"
            className="w-11 h-11 glass rounded-full flex items-center justify-center text-gold hover:bg-[rgba(212,175,55,0.15)] transition-colors"
          >
            <RiArrowRightLine size={18} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
