import { useState, useEffect, useRef } from 'react';

/**
 * useCounter – animates a number from 0 to `target` when `isActive` becomes true.
 * @param {number} target   - Final value
 * @param {number} duration - Animation duration in ms (default 2000)
 * @param {boolean} isActive - Whether to start counting
 */
export function useCounter(target, duration = 2000, isActive = true) {
  const [count, setCount] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        raf.current = requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    }

    raf.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, isActive]);

  return count;
}
