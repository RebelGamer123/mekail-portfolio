import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <section id="home" className="home-sec">
      <div className="hero-content">
        <span className="badge">CREATIVE DEVELOPER</span>
        <h1>MEKAIL <span>HUSSAIN</span></h1>
        <p>Software Engineering Student at SZABIST, specialized in building modern web applications with a focus on clean UI/UX.</p>
        <div className="hero-btns">
          <a href="#contact" className="main-btn">View My Work</a>
        </div>
      </div>

      <div className="marquee">
        <div className="marquee-content">
          <span>WEB DEVELOPMENT • UI/UX DESIGN • SZABIST STUDENT • REACT JS • </span>
          <span>WEB DEVELOPMENT • UI/UX DESIGN • SZABIST STUDENT • REACT JS • </span>
        </div>
      </div>
    </section>
  );
};

export default Home;