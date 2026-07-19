import { motion } from 'framer-motion';

/**
 * AnimatedButton – Luxury magnetic-style button with ripple, shimmer, and gold hover.
 * @param {'gold'|'outline'|'ghost'} variant
 */
export default function AnimatedButton({
  children,
  variant = 'gold',
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  icon,
}) {
  const base = variant === 'gold' ? 'btn-gold' : variant === 'outline' ? 'btn-outline' : 'btn-outline';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${className} relative flex items-center justify-center gap-2 select-none`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {icon && <span className="text-base">{icon}</span>}
      {children}
    </motion.button>
  );
}
