// src/components/Header.jsx
import React from 'react';
import { personalData } from '../data';

const Header = () => {
  return (
    <header>
      <h1>{personalData.name}</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
};

export default Header;