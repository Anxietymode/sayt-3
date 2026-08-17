import React from 'react';
import './OurWork.css';
import img3 from '../../assets/e4541383cf217ef57c200ba5a214885e8e1da4b6.jpg';
import img4 from '../../assets/7210785edf95429aa76ad463033d1d1f02754392.jpg';
import img5 from '../../assets/9eae152394cc9a2bf3e1fe49efd07da80ca7173e.jpg';

const works = [
  { img: img3, alt: 'UI App' },
  { img: img4, alt: 'Mars Poster' },
  { img: img5, alt: '3D Elements' },
];

function OurWork() {
  return (
    <section className="work">
      <h2 className="section-title text-center work-heading">OUR WORK</h2>
      <div className="work-grid">
        {works.map((work, index) => (
          <div className="work-item" key={index}>
            <img src={work.img} alt={work.alt} />
          </div>
        ))}
      </div>
      <div className="work-banner">
        <button className="btn-view-all">VIEW ALL</button>
      </div>
    </section>
  );
}

export default OurWork;
