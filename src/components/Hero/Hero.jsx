import React from 'react';
import './Hero.css';
import img1 from "../../assets/b7f72c2104c615ddd4ad6b963219054a38bd3d09.jpg"
import img2 from "../../assets/f89d4116350b3edff1d4b151b7b9c9b769f7f0c9.jpg"
function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1 className="hero-title">
          BRANDING &<br/>DIGITAL DESIGN<br/>STUDIO.
        </h1>
        <div className="hero-images">
          <div className="img-wrapper left-img">
            <img src={img1} alt="Working" />
            <div className="red-stamp">
              <svg viewBox="0 0 100 100" className="stamp-text">
                <path id="curve" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent"/>
                <text fill="#fff" fontSize="11.5" fontWeight="bold" letterSpacing="1.5">
                  <textPath href="#curve">AWARD WINNING DIGITAL STUDIO •</textPath>
                </text>
              </svg>
            </div>
          </div>
          <div className="img-wrapper right-img">
            <img src={img2} alt="Team meeting" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;