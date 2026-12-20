import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { CLOSE_TIME, OPEN_TIME, SHOP_ADDRESS } from '../config';
import './Hero.css';

const TAGLINE_TEXT = `${SHOP_ADDRESS}'s favourite tea spot`;

const STEAM_PATHS = [
  { d: 'M14 44 Q8 32 15 21 Q21 11 13 2', duration: 2.3, delay: 0, drift: -4 },
  { d: 'M28 44 Q34 31 27 20 Q21 10 29 2', duration: 2.8, delay: 0.45, drift: 4 },
  { d: 'M42 44 Q36 30 43 19 Q49 9 41 2', duration: 2.5, delay: 0.9, drift: -3 },
  { d: 'M56 44 Q62 32 55 21 Q49 11 57 2', duration: 3.1, delay: 1.35, drift: 5 },
  { d: 'M70 44 Q64 31 71 20 Q76 10 69 2', duration: 2.65, delay: 0.65, drift: -4 },
];

const FLOATING_ITEMS = [
  { id: 'leaf-1', type: 'leaf', posClass: 'hero__orbit--1', duration: 4.4, delay: 0, rotate: 14 },
  { id: 'cardamom', type: 'cardamom', posClass: 'hero__orbit--2', duration: 5.1, delay: 0.4, rotate: -18 },
  { id: 'sparkle-1', type: 'sparkle', posClass: 'hero__orbit--3', duration: 3.8, delay: 0.8, rotate: 20 },
  { id: 'bean', type: 'bean', posClass: 'hero__orbit--4', duration: 4.9, delay: 0.2, rotate: -15 },
  { id: 'cookie', type: 'cookie', posClass: 'hero__orbit--5', duration: 5.4, delay: 0.6, rotate: 12 },
  { id: 'leaf-2', type: 'leaf', posClass: 'hero__orbit--6', duration: 4.6, delay: 1.0, rotate: -16 },
];

function CardamomIcon() {
  return (
    <svg viewBox="0 0 32 32" className="hero__mini-svg" aria-hidden="true">
      <ellipse
        cx="16"
        cy="16"
        rx="6.5"
        ry="10.5"
        transform="rotate(28 16 16)"
        fill="#4F772D"
        stroke="#5D3A1A"
        strokeWidth="1.8"
      />
      <path d="M12.5 10.5 L19 21.5" stroke="#A7C957" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function CoffeeBeanIcon() {
  return (
    <svg viewBox="0 0 32 32" className="hero__mini-svg" aria-hidden="true">
      <ellipse
        cx="16"
        cy="16"
        rx="7"
        ry="10.5"
        transform="rotate(-24 16 16)"
        fill="#5D3A1A"
        stroke="#2B1B0E"
        strokeWidth="1.6"
      />
      <path
        d="M13 8.5 Q18 16 19 23.5"
        fill="none"
        stroke="#FFF8EE"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FloatingItemVisual({ type }) {
  if (type === 'cardamom') return <CardamomIcon />;
  if (type === 'bean') return <CoffeeBeanIcon />;
  if (type === 'cookie') return <span>🍪</span>;
  if (type === 'sparkle') return <span className="hero__orbit-sparkle">✨</span>;
  return <span>🍃</span>;
}

const HEADING_WORDS = [
  { text: 'Fresh', isChai: false },
  { text: 'Chai', isChai: true, suffix: ',' },
  { text: 'Made', isChai: false },
  { text: 'with', isChai: false },
  { text: 'Love', isChai: false },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  );
  const [typedCount, setTypedCount] = useState(() =>
    prefersReducedMotion ? TAGLINE_TEXT.length : 0
  );
  const [ripples, setRipples] = useState([]);
  const rippleTimersRef = useRef([]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 18 });

  const cupParallaxX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const cupParallaxY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const orbitParallaxX = useTransform(smoothX, [-1, 1], [22, -22]);
  const orbitParallaxY = useTransform(smoothY, [-1, 1], [18, -18]);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const handler = (event) => setIsFinePointer(event.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined;
    }

    let intervalId;
    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= TAGLINE_TEXT.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 38);
    }, 520);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const timers = rippleTimersRef.current;
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId));
    };
  }, []);

  const handleMouseMove = (event) => {
    if (!isFinePointer || prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleViewMenuClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX ? event.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
    const y = event.clientY ? event.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;
    const id = Date.now() + Math.random();

    setRipples((prev) => [...prev, { id, x, y, size }]);
    const timerId = setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 550);
    rippleTimersRef.current.push(timerId);

    scrollToSection('menu');
  };

  const displayTagline = prefersReducedMotion
    ? TAGLINE_TEXT
    : TAGLINE_TEXT.slice(0, typedCount);
  const isTypingDone = displayTagline.length >= TAGLINE_TEXT.length;
  const enableParallax = isFinePointer && !prefersReducedMotion;

  return (
    <section
      id="home"
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="hero__blob hero__blob--one"
        animate={{ x: [-18, 22], y: [-14, 18], scale: [1, 1.08] }}
        transition={{ duration: 9, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      />
      <motion.div
        className="hero__blob hero__blob--two"
        animate={{ x: [20, -18], y: [18, -16], scale: [1.05, 0.96] }}
        transition={{ duration: 11, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      />
      <motion.div
        className="hero__blob hero__blob--three"
        animate={{ x: [-12, 16], y: [12, -14], scale: [0.98, 1.06] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      />

      <div className="hero__container">
        <div className="hero__content">
          <motion.span
            className="hero__badge"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <motion.span
              className="hero__live-dot"
              aria-hidden="true"
              animate={{ scale: [1, 1.45, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span>
              Open {OPEN_TIME} - {CLOSE_TIME}
            </span>
          </motion.span>

          <h1 className="hero__heading">
            {HEADING_WORDS.map((word, idx) => (
              <motion.span
                key={word.text}
                className="hero__word-wrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.12 + idx * 0.09,
                  ease: 'easeOut',
                }}
              >
                {word.isChai ? (
                  <>
                    <motion.span
                      className="hero__heading-chai"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {word.text}
                    </motion.span>
                    {word.suffix}
                  </>
                ) : (
                  word.text
                )}
                {idx < HEADING_WORDS.length - 1 ? ' ' : ''}
              </motion.span>
            ))}
          </h1>

          <p className="hero__tagline" aria-label={TAGLINE_TEXT}>
            <span>{displayTagline}</span>
            {!isTypingDone && <span className="hero__caret" aria-hidden="true">|</span>}
          </p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
          >
            <motion.button
              type="button"
              className="hero__btn hero__btn--primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleViewMenuClick}
            >
              <motion.span
                className="hero__btn-shine"
                aria-hidden="true"
                initial={{ x: '-140%' }}
                animate={{ x: ['-140%', '260%'] }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  repeatDelay: 3.2,
                  ease: 'easeInOut',
                }}
              />
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className="hero__ripple"
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
              <span className="hero__btn-label">View Menu</span>
            </motion.button>

            <motion.button
              type="button"
              className="hero__btn hero__btn--outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
            >
              <span className="hero__btn-fill" aria-hidden="true" />
              <span className="hero__btn-label">Visit Us</span>
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        >
          <motion.div
            className="hero__orbit-layer"
            aria-hidden="true"
            style={enableParallax ? { x: orbitParallaxX, y: orbitParallaxY } : undefined}
          >
            {FLOATING_ITEMS.map((item) => (
              <motion.div
                key={item.id}
                className={`hero__orbit-item ${item.posClass}`}
                animate={{
                  y: [-7, 7],
                  rotate: [-item.rotate, item.rotate],
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              >
                <FloatingItemVisual type={item.type} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="hero__cup-stage"
            style={enableParallax ? { x: cupParallaxX, y: cupParallaxY } : undefined}
          >
            <svg
              className="hero__steam-svg"
              viewBox="0 0 84 48"
              aria-hidden="true"
            >
              {STEAM_PATHS.map((steam, idx) => (
                <motion.path
                  key={idx}
                  d={steam.d}
                  fill="none"
                  stroke="#5D3A1A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ y: 12, x: 0, opacity: 0 }}
                  animate={{
                    y: -16,
                    x: [0, steam.drift, -steam.drift * 0.6, 0],
                    opacity: [0, 0.55, 0],
                  }}
                  transition={{
                    duration: steam.duration,
                    delay: steam.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </svg>

            <div className="hero__circle-wrap">
              <motion.div
                className="hero__saffron-glow"
                aria-hidden="true"
                animate={{ scale: [0.95, 1.09], opacity: [0.35, 0.68] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              />

              <motion.div
                className="hero__dotted-ring"
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              />

              <motion.div
                className="hero__cup-circle"
                animate={{ y: [-9, 9], rotate: [-3.5, 3.5] }}
                transition={{
                  duration: 3.1,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              >
                <span className="hero__cup-emoji" role="img" aria-label="Hot cup of tea">
                  ☕
                </span>
              </motion.div>
            </div>

            <motion.div
              className="hero__cup-shadow"
              aria-hidden="true"
              animate={{ scaleX: [1.08, 0.82], opacity: [0.24, 0.12] }}
              transition={{
                duration: 3.1,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        className="hero__scroll-indicator"
        onClick={() => scrollToSection('menu')}
      >
        <span className="hero__mouse" aria-hidden="true">
          <motion.span
            className="hero__mouse-dot"
            animate={{ y: [0, 12], opacity: [1, 0.2] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span className="hero__scroll-text">Scroll for menu</span>
      </button>

      <div className="hero__wave-wrap" aria-hidden="true">
        <motion.svg
          className="hero__wave"
          viewBox="0 0 2880 80"
          preserveAspectRatio="none"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M0,44 C240,78 480,10 720,44 C960,78 1200,10 1440,44 C1680,78 1920,10 2160,44 C2400,78 2640,10 2880,44 L2880,80 L0,80 Z"
            fill="var(--cream)"
          />
        </motion.svg>
      </div>
    </section>
  );
}
