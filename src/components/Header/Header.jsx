import React from 'react';
import { FaLayerGroup } from 'react-icons/fa';
import { FiShoppingCart } from 'react-icons/fi';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo-area">
          <div className="logo-icon">
            <FaLayerGroup size={16} color="#fff" />
          </div>
          <div className="logo-text">Görm</div>
          <div className="logo-subtext">
            AWARD UI/UX DESIGNS<br/>BRANDING AGENCY
          </div>
        </div>
        
        <div className="hamburger">
          <span></span>
          <span></span>
        </div>

        <div className="header-right">
          <div className="cart">
            <FiShoppingCart size={20} /> <span className="cart-count">0</span>
          </div>
          <button className="btn-contact">CONTACT US</button>
        </div>
      </div>
    </header>
  );
}

export default Header;