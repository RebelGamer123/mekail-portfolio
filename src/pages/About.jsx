import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    { name: "Web Development", level: "90%" },
    { name: "React JS", level: "85%" },
    { name: "UI/UX Design", level: "75%" },
    { name: "Problem Solving", level: "80%" }
  ];

  return (
    <section id="about" className="about-sec">
      <div className="about-grid">
        <div className="about-text">
          <h5>// ABOUT ME</h5>
          <h2>Innovating Through <span>Expertise</span></h2>
          <p>Being a Software Engineering student at SZABIST, I focus on the intersection of design and code.</p>
          
          <div className="skills-container">
            {skills.map((skill, index) => (
              <div key={index} className="skill-box">
                <div className="skill-info">
                  <span>{skill.name}</span>
                  <span>{skill.level}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: skill.level }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="about-img-box">
           
           <div className="glass-card">SZABIST BSSE</div>
        </div>
      </div>
    </section>
  );
};

export default About;