import React, { useMemo } from 'react';
import { FaStar } from 'react-icons/fa';
import './FunFacts.css';


function FunFacts() {
  const facts = useMemo(() => [
    { num: '10+', label: 'Years Experience' },
    { num: '340+', label: 'Projects Done' },
    { num: '12', label: 'Awards Won' },
    { num: '500+', label: 'Happy Clients' }
  ], []);

  return (
    <section className="fun-facts">
      <div className="container text-center">
        <h2 className="section-title">FUN FACTS</h2>
        <div className="facts-grid">
          {facts.map((fact, index) => (
            <div className="fact-item" key={index}>
              <div className="fact-icon"><FaStar /></div>
              <h3 className="fact-num">{fact.num}</h3>
              <p className="fact-label">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FunFacts;