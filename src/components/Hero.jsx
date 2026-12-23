import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero section-container">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="hero-content">
        <p className="eyebrow"><span /> Available for opportunities</p>
        <h1>Building thoughtful products with <span>code.</span></h1>
        <p className="hero-role">Java Full-Stack Developer <b>&amp;</b> DevOps Engineer</p>
        <p className="hero-copy">
          I build reliable web experiences, scalable APIs, and practical cloud-ready solutions.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="button button-primary">View my work <span aria-hidden="true">→</span></a>
          <a href="/Jay_Prajapat_cv.pdf" download className="button button-secondary">Download resume</a>
        </div>
      </div>
      <div className="hero-portrait" aria-label="Portrait of Jay Prajapati">
        <div className="portrait-ring">
          <img src="/image.jpeg" alt="Jay Prajapati" />
        </div>
        <div className="floating-card floating-card-top">
          <span className="status-dot" />
          <div><strong>Full-Stack</strong><small>Java · React</small></div>
        </div>
        <div className="floating-card floating-card-bottom">
          <strong>DevOps</strong>
          <small>Docker · AWS</small>
        </div>
      </div>
    </section>
  );
};

export default Hero;



