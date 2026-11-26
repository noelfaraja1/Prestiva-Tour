import { motion, useInView, useMotionValue, useReducedMotion, animate } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/** Fades and lifts children into view once. */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }) {
  const reduce = useReducedMotion();
  const Cmp = motion[as] ?? motion.div;
  return (
    <Cmp className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </Cmp>
  );
}

/** Staggered grid: each direct child animates in sequence. */
export function Stagger({ children, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}>
      {children}
    </motion.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } },
};

/** Counts up to `to` when scrolled into view. */
export function Counter({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(mv, to, { duration, ease: 'easeOut', onUpdate: (v) => setDisplay(Math.round(v).toLocaleString('en-US')) });
    return () => controls.stop();
  }, [inView, to, duration, mv]);
  return <span ref={ref}>{display}{suffix}</span>;
}
