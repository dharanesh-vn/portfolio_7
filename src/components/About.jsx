// src/components/About.jsx
import React from 'react';
import { education } from '../data';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <h2>About Me</h2>
        
        {/* This new div will center all the content within it */}
        <div className="section-content">
          {education.map((edu, index) => (
            <div key={index} className="education-entry">
              <h3>{edu.degree}</h3>
              <p>{edu.institution}</p>
              <p>{edu.period}</p>
              <p>GPA/Score: {edu.gpa}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;