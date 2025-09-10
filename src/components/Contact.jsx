// src/components/Contact.jsx
import React from 'react';
import { personalData } from '../data';

// Import icons
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact">
      <div className="container">
        <h2>Contact Me</h2>
        <div className="contact-info">
          <p>
            <FiMail size={24} color="#FFCB61" />
            <a href={`mailto:${personalData.email}`}>{personalData.email}</a>
          </p>
          <p>
            <FiLinkedin size={24} color="#FFCB61" />
            <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn Profile
            </a>
          </p>
          <p>
            <FiGithub size={24} color="#FFCB61" />
            <a href={personalData.github} target="_blank" rel="noopener noreferrer">
              GitHub Profile
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;