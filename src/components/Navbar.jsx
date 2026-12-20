import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Menu', id: 'menu' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

const underlineVariants = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1 },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const visibleSet = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        });

        const active = [...sectionIds].reverse().find((id) => visibleSet.has(id));
        if (active) {
          setActiveId(active);
        }
      },
      {
        rootMargin: '-85px 0px -45% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const scrollToId = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLinkClick = (event, id, isMobile = false) => {
    event.preventDefault();
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }

    if (isMobile || isOpen) {
      setIsOpen(false);
      scrollTimerRef.current = setTimeout(() => {
        scrollToId(id);
      }, 300);
    } else {
      scrollToId(id);
    }
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="navbar__inner">
        <a
          href="#home"
          className="navbar__logo"
          onClick={(event) => handleLinkClick(event, 'home')}
        >
          <span aria-hidden="true">☕</span>
          <span>Appu Adda</span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                initial="rest"
                whileHover="hover"
                animate={isActive ? 'hover' : 'rest'}
                onClick={(event) => handleLinkClick(event, link.id)}
              >
                <span>{link.label}</span>
                <motion.span
                  className="navbar__underline"
                  variants={underlineVariants}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                />
              </motion.a>
            );
          })}
        </nav>

        <button
          type="button"
          className={`navbar__hamburger ${isOpen ? 'is-open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="navbar__bar" />
          <span className="navbar__bar" />
          <span className="navbar__bar" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="navbar__mobile"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            <div className="navbar__mobile-inner">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`navbar__mobile-link ${
                      isActive ? 'navbar__mobile-link--active' : ''
                    }`}
                    onClick={(event) => handleLinkClick(event, link.id, true)}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
