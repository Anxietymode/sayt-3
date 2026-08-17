import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about">
      <div className="container about-grid">
        <div className="about-left">
          <h2 className="about-title">WE'RE A<br/>CREATIVE<br/>DIGITAL<br/>STUDIO</h2>
        </div>
        <div className="about-right">
          <p className="about-lead">
            Görm is an award-winning UI/UX design and branding agency based in New York, USA.
          </p>
          <p className="about-text">
            With over 10 years of experience, we have helped hundreds of companies to grow their business online. We create digital experiences that are tailored to your target audience and designed to drive results.
          </p>
          <button className="btn-about">ABOUT US</button>
        </div>
      </div>
    </section>
  );
}

export default About;