// src/components/Footer.jsx
import React from 'react';
import { personalData } from '../data';

const Footer = () => {
  return (
    <footer>
      <p>&copy; 2024 {personalData.name}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;