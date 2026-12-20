import { motion } from 'framer-motion';
import { SHOP_PHONE_LINK } from '../config';
import './FloatingCall.css';

export default function FloatingCall() {
  return (
    <div className="floating-call">
      <motion.span
        className="floating-call__pulse"
        aria-hidden="true"
        animate={{ scale: [1, 1.38], opacity: [0.5, 0] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.a
        href={`tel:${SHOP_PHONE_LINK}`}
        className="floating-call__btn"
        aria-label="Call Appu Adda Tea Shop"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        <span className="floating-call__emoji" aria-hidden="true">
          📞
        </span>
      </motion.a>
    </div>
  );
}
