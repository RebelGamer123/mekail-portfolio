import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">MEKAIL<span>.</span></div>
      
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="nav-btn-container">
        <a href="#contact" className="nav-btn">Let's Talk</a>
      </div>
    </nav>
  );
};

export default Navbar;