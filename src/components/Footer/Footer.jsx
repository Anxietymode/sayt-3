import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="footer-logo">Görm</div>
          <p className="footer-text">
            Award-winning UI/UX design and branding agency based in New York, USA.
          </p>
        </div>
        <div className="footer-col">
          <h4>Social</h4>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter / X</a></li>
            <li><a href="#">LinkedIn</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:hello@gorm.com">hello@gorm.com</a></li>
            <li><a href="tel:+1234567890">+1 234 567 890</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Görm. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;