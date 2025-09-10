// src/components/Skills.jsx
import React from 'react';
import { skills } from '../data';

const Skills = () => {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skills-container">
        <div className="skill-category">
          <h3>Languages</h3>
          <ul>
            {skills.languages.map((lang, index) => (
              <li key={index}>{lang}</li>
            ))}
          </ul>
        </div>
        <div className="skill-category">
          <h3>Database</h3>
          <ul>
            {skills.database.map((db, index) => (
              <li key={index}>{db}</li>
            ))}
          </ul>
        </div>
        <div className="skill-category">
          <h3>Developer Tools</h3>
          <ul>
            {skills.developerTools.map((tool, index) => (
              <li key={index}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;