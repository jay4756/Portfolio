import React from 'react';

const Header = () => (
  <header className="site-header">
    <div className="header-inner">
      <a href="#home" className="brand" aria-label="Jay Prajapati, home">
        <span className="brand-mark">JP</span>
        <span className="brand-name">Jay Prajapati</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#skill">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact" className="nav-cta">Let&apos;s talk</a>
      </nav>
    </div>
  </header>
);

export default Header;








