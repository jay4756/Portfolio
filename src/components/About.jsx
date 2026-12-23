import React from 'react';

const About = () => (
  <section id="about" className="section-container content-section">
    <div className="section-heading">
      <p className="section-kicker">01 / About</p>
      <h2>Curious mind.<br /><span>Practical builder.</span></h2>
    </div>
    <div className="about-copy">
      <p>
        I&apos;m a Java Full-Stack Developer with hands-on experience creating web applications using Java,
        Spring Boot, React.js, and MySQL.
      </p>
      <p>
        I enjoy turning complex problems into clean, maintainable solutions—from REST APIs and database
        integrations to Docker deployments and Python-powered data analysis.
      </p>
      <div className="about-stats">
        <div><strong>Full-Stack</strong><span>End-to-end development</span></div>
        <div><strong>Cloud-ready</strong><span>Docker · AWS · Linux</span></div>
      </div>
    </div>
  </section>
);

export default About;
