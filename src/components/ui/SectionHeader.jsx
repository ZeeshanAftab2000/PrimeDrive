import { motion } from 'framer-motion';

/**
 * SectionHeader – reusable luxury section heading with gold accent tag.
 * @param {string} tag        - Small label above the title (e.g. "Our Fleet")
 * @param {string} title      - Bold section title
 * @param {string} titleAccent- Part of title rendered in gold gradient
 * @param {string} subtitle   - Optional muted paragraph below title
 * @param {'center'|'left'} align - Text alignment (default 'center')
 */
export default function SectionHeader({
  tag,
  title,
  titleAccent,
  subtitle,
  align = 'center',
}) {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <motion.div
      className={`flex flex-col gap-3 mb-16 ${alignClass}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Tag */}
      {tag && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-gold">
          <span className="w-8 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
          {tag}
          <span className="w-8 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </span>
      )}

      {/* Title */}
      <h2
        className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        {title}{' '}
        {titleAccent && (
          <em className="gradient-text not-italic">{titleAccent}</em>
        )}
      </h2>

      {/* Gold divider */}
      <div className="gold-divider" style={align === 'left' ? { margin: '0.5rem 0' } : {}} />

      {/* Subtitle */}
      {subtitle && (
        <p className="text-muted text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
