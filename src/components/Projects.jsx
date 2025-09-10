// src/components/Projects.jsx
import React from 'react';
import { projects } from '../data';

const Projects = () => {
  return (
    <section id="projects">
      <div className="container"> {/* Add this container div */}
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>
                <strong>Technologies:</strong> {project.technologies}
              </p>
              <ul>
                {project.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div> {/* And close it here */}
    </section>
  );
};

export default Projects;