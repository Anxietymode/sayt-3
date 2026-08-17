import React from 'react';
import './Testimonials.css';
import img6 from "../../assets/f320c7adff6d220f96abf38233a898c3ea6f2a43.jpg"

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container text-center">
        <h2 className="section-title">TESTIMONIALS</h2>
        <div className="test-content">
          <img src={img6} alt="Client" className="test-avatar" />
          <h3 className="test-quote">
            "TOGETHER WITH THE DESIGN TEAM, WE<br/>HAVE CREATED A BRAND THAT STANDS OUT."
          </h3>
          <p className="test-author">JOHN DOE<br/><span className="test-author-company">CEO OF TECH</span></p>
          <div className="test-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;