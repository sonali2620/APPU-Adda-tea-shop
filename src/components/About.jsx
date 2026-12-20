import { motion } from 'framer-motion';
import './About.css';

const HIGHLIGHTS = [
  {
    emoji: '🍵',
    title: 'Fresh Tea',
    subtitle: 'Brewed hot all day',
  },
  {
    emoji: '☕',
    title: 'Great Coffee',
    subtitle: 'Rich and full of aroma',
  },
  {
    emoji: '🍪',
    title: 'Tasty Snacks',
    subtitle: 'Biscuits and chips',
  },
];

export default function About() {
  return (
    <section id="about" className="about" aria-label="About section">
      <div className="about__container">
        <div className="about__header">
          <h2 className="about__heading">Our Story</h2>
          <div className="about__divider" />
        </div>

        <div className="about__layout">
          <motion.div
            className="about__story"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <p className="about__paragraph">
              At Appu Adda, every cup is made fresh with love. From strong black tea
              to spicy masala tea and hot coffee, we bring the taste of home to
              Hirerugi. Stop by, relax and enjoy your chai with biscuits and chips.
            </p>
          </motion.div>

          <div className="about__highlights">
            {HIGHLIGHTS.map((item, index) => (
              <motion.div
                key={item.title}
                className="about-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, boxShadow: '0 14px 30px rgba(93, 58, 26, 0.14)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.12,
                  ease: 'easeOut',
                }}
              >
                <span className="about-card__emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <div className="about-card__text">
                  <h3 className="about-card__title">{item.title}</h3>
                  <p className="about-card__subtitle">{item.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
