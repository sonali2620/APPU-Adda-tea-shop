import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CLOSE_TIME,
  MAPS_LINK,
  OPEN_TIME,
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_LINK,
} from '../config';
import './Contact.css';

function parseTimeToMinutes(timeStr) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(timeStr.trim());
  if (!match) return 0;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();

  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function checkIsShopOpen() {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = parseTimeToMinutes(OPEN_TIME);
  const closeMinutes = parseTimeToMinutes(CLOSE_TIME);
  return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
}

const INFO_CARDS = [
  {
    emoji: '📍',
    label: 'Address',
    value: SHOP_ADDRESS,
  },
  {
    emoji: '🕖',
    label: 'Timings',
    value: `${OPEN_TIME} - ${CLOSE_TIME} (open every day)`,
  },
  {
    emoji: '📞',
    label: 'Phone',
    value: SHOP_PHONE_DISPLAY,
  },
];

export default function Contact() {
  const [isOpen, setIsOpen] = useState(checkIsShopOpen);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsOpen(checkIsShopOpen());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="contact" className="contact" aria-label="Contact section">
      <div className="contact__container">
        <div className="contact__header">
          <h2 className="contact__heading">Visit Us</h2>
          <div className="contact__divider" />
          <div className="contact__status-wrap">
            <span
              className={`contact__status-badge ${
                isOpen ? 'contact__status-badge--open' : 'contact__status-badge--closed'
              }`}
            >
              <span className="contact__status-dot" aria-hidden="true" />
              {isOpen ? 'Open now' : 'Closed now'}
            </span>
          </div>
        </div>

        <div className="contact__grid">
          {INFO_CARDS.map((card, index) => (
            <motion.div
              key={card.label}
              className="contact-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
            >
              <span className="contact-card__emoji" aria-hidden="true">
                {card.emoji}
              </span>
              <p className="contact-card__label">{card.label}</p>
              <p className="contact-card__value">{card.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="contact__actions">
          <motion.a
            href={`tel:${SHOP_PHONE_LINK}`}
            className="contact__btn contact__btn--call"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Call Now
          </motion.a>

          <motion.a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__btn contact__btn--directions"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Get Directions
          </motion.a>
        </div>
      </div>
    </section>
  );
}
