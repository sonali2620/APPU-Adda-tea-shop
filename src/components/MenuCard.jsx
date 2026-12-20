import { motion } from 'framer-motion';
import './MenuCard.css';

const wiggleVariants = {
  rest: { rotate: 0 },
  hover: {
    rotate: [0, -10, 10, -6, 6, 0],
    transition: { duration: 0.45, ease: 'easeInOut' },
  },
};

export default function MenuCard({ item, index }) {
  const hasPrice = item.price !== null && item.price !== undefined;

  return (
    <motion.article
      layout
      className="menu-card"
      initial="rest"
      whileInView="visible"
      whileHover="hover"
      exit="exit"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        rest: { opacity: 0, y: 24, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.4,
            delay: index * 0.08,
            ease: 'easeOut',
          },
        },
        hover: {
          opacity: 1,
          y: -8,
          scale: 1,
          boxShadow: '0 18px 36px rgba(93, 58, 26, 0.16)',
          transition: { duration: 0.22, ease: 'easeOut' },
        },
        exit: {
          opacity: 0,
          y: 12,
          scale: 0.92,
          transition: { duration: 0.2, ease: 'easeIn' },
        },
      }}
    >
      <div className="menu-card__emoji-circle">
        <motion.div variants={wiggleVariants}>
          <motion.span
            className="menu-card__emoji"
            role="img"
            aria-label={item.name}
            animate={{ y: [-4, 4] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              repeatType: 'mirror',
              ease: 'easeInOut',
            }}
          >
            {item.emoji}
          </motion.span>
        </motion.div>
      </div>

      <h3 className="menu-card__name">{item.name}</h3>
      <p className="menu-card__description">{item.description}</p>

      {hasPrice ? (
        <span className="menu-card__price">₹{item.price}</span>
      ) : (
        <span className="menu-card__shop-badge">Available at shop</span>
      )}
    </motion.article>
  );
}
