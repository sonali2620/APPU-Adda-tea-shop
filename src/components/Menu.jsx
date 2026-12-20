import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { SHOP_PHONE_DISPLAY, SHOP_PHONE_LINK } from '../config';
import menuItems, { CATEGORIES } from '../data/menu';
import MenuCard from './MenuCard';
import './Menu.css';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="menu" aria-label="Menu section">
      <div className="menu__decor menu__decor--circle-top" aria-hidden="true" />
      <div className="menu__decor menu__decor--circle-bottom" aria-hidden="true" />
      <svg
        className="menu__decor menu__decor--leaf-left"
        viewBox="0 0 120 120"
        aria-hidden="true"
      >
        <path
          d="M20 100 C25 45, 65 20, 105 18 C98 62, 72 95, 20 100 Z"
          fill="currentColor"
        />
      </svg>
      <svg
        className="menu__decor menu__decor--leaf-right"
        viewBox="0 0 120 120"
        aria-hidden="true"
      >
        <path
          d="M100 100 C95 45, 55 20, 15 18 C22 62, 48 95, 100 100 Z"
          fill="currentColor"
        />
      </svg>

      <div className="menu__container">
        <div className="menu__header">
          <h2 className="menu__heading">Our Menu</h2>
          <div className="menu__divider" />
          <p className="menu__subtitle">Fresh and hot, every day</p>
        </div>

        <LayoutGroup id="menu-categories">
          <div className="menu__tabs" role="tablist" aria-label="Menu categories">
            {CATEGORIES.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`menu__chip ${isSelected ? 'menu__chip--active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="menuCategoryHighlight"
                      className="menu__chip-highlight"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="menu__chip-label">{category}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <motion.div layout className="menu__grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="menu__order-cta">
          <p className="menu__order-text">
            Visit us or call {SHOP_PHONE_DISPLAY} to order ☕
          </p>
          <motion.a
            href={`tel:${SHOP_PHONE_LINK}`}
            className="menu__call-btn"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Call Now
          </motion.a>
        </div>
      </div>
    </section>
  );
}
