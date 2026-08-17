import React, { useMemo } from 'react';
import { FaLayerGroup } from 'react-icons/fa';
import './Services.css';

function Services() {
  const services = useMemo(() => [
    { title: 'UI/UX DESIGN', desc: 'We create intuitive, user-centric interfaces that engage and convert.' },
    { title: 'DEVELOPMENT', desc: 'We build scalable, high-performance web and mobile applications.' },
    { title: 'BRANDING', desc: 'We craft compelling brand identities that resonate with your audience.' }
  ], []);

  return (
    <section className="services">
      <div className="container text-center">
        <h2 className="section-title">WE BUILD<br/>EXPERIENCES</h2>
        <div className="services-grid">
          {services.map((srv, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                <FaLayerGroup size={24} color="#fff" />
              </div>
              <h3>{srv.title}</h3>
              <p>{srv.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;