import React, { useMemo } from 'react';
import './Skills.css';
import img7 from "../../assets/547e8a5c84bd7155c1d9bbaa1394a14f762604dc.jpg"
function Skills() {
  const skills = useMemo(() => [
    { name: 'Graphic Design', percent: 90 },
    { name: 'UI/UX Design', percent: 85 },
    { name: 'Web Development', percent: 95 },
    { name: 'Motion Graphic', percent: 80 }
  ], []);

  return (
    <section className="skills">
      <div className="container skills-grid">
        <div className="skills-left">
          <h2 className="section-title">OUR SKILLS</h2>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <div className="skill-item" key={index}>
                <div className="skill-info">
                  <span>{skill.name}</span>
                  <span>{skill.percent}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ '--fill-width': `${skill.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="skills-right">
          <img src={img7} alt="Team at desk" />
        </div>
      </div>
    </section>
  );
}

export default Skills;