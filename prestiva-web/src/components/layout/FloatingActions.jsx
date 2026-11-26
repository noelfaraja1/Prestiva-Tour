import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext.jsx';

/** Back-to-top and WhatsApp shortcuts, shown after the visitor scrolls. */
export default function FloatingActions() {
  const [show, setShow] = useState(false);
  const toast = useToast();
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6">
          <button onClick={() => toast('WhatsApp chat opens once the business number is confirmed.', 'info')} className="grid size-13 place-items-center rounded-full bg-forest text-white shadow-lift transition hover:scale-105" aria-label="Chat on WhatsApp">
            <MessageCircle className="size-6" />
          </button>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="grid size-13 place-items-center rounded-full bg-navy text-white shadow-lift transition hover:scale-105" aria-label="Back to top">
            <ArrowUp className="size-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
