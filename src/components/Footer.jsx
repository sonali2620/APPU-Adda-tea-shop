import {
  CLOSE_TIME,
  OPEN_TIME,
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_LINK,
} from '../config';
import './Footer.css';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__logo">Appu Adda</p>
            <p className="footer__meta">📍 {SHOP_ADDRESS}</p>
            <p className="footer__meta">
              🕒 {OPEN_TIME} - {CLOSE_TIME}
            </p>
            <p className="footer__meta">
              <a href={`tel:${SHOP_PHONE_LINK}`} className="footer__phone">
                📞 {SHOP_PHONE_DISPLAY}
              </a>
            </p>
          </div>

          <nav className="footer__links" aria-label="Footer navigation">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="footer__link"
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Appu Adda. Made with ☕ in {SHOP_ADDRESS}</p>
        </div>
      </div>
    </footer>
  );
}
