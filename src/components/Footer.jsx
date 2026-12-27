import { Link } from 'react-router-dom';
import { SITE_NAME } from '../config/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{SITE_NAME}</p>
          <p className="muted small-text">
            A free online clock, alarm and countdown timer that runs in your browser.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p className="muted small-text">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
