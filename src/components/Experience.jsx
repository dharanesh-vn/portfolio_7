// src/components/Experience.jsx
import React from 'react';
import { experience } from '../data';

const Experience = () => {
  return (
    <section id="experience">
      <div className="container">
        <h2>Experience</h2>
        
        {/* This new div will center all the content within it */}
        <div className="section-content">
          {experience.map((exp, index) => (
            <div key={index} className="experience-entry">
              <h3>{exp.title}</h3>
              <p>
                <strong>{exp.company}</strong>
              </p>
              <p>
                <em>{exp.period}</em>
              </p>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;