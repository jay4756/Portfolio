import React from 'react';

const projects = [
  { title: 'Food Store', description: 'A modern food shopping experience with responsive product browsing.', tags: ['React', 'Java', 'Spring Boot', 'docker', 'AWS'], link: 'https://github.com/jay4756/food-store', number: '01' },
  { title: 'Personal Portfolio', description: 'A polished developer portfolio focused on clarity and presentation.', tags: ['React', 'JavaScript'], link: 'https://github.com/jay4756/Portfolio', number: '02' },
  { title: 'Course Management', description: 'Full-stack course management application with Spring Boot REST APIs.', tags: ['React', 'Java', 'Spring Boot'], link: 'https://github.com/jay4756/full-stack-project', number: '03' },
  { title: 'BrainBoost Game', description: 'Interactive brain-training application built as a full-stack experience.', tags: ['Java', 'Spring Boot', 'React'], link: 'https://github.com/jay4756/BrainBoostGame-', number: '04' },
  { title: 'cybercrime', description: 'A responsive landing page for a cybersecurity awareness campaign.', tags: ['HTML', 'CSS', 'JavaScript', 'php'], link: 'https://github.com/jay4756/cybercrime', number: '05' },
  { title: 'task-manager', description: 'A task management application with a focus on usability and efficiency.', tags: ['React', 'Java', 'Spring Boot'], link: 'https://github.com/jay4756/task_Manager', number: '06' },
];

const Projects = () => (
  <section id="projects" className="section-container content-section projects-section">
    <div className="section-heading project-heading">
      <div>
        <p className="section-kicker">03 / Work</p>
        <h2>Selected <span>projects.</span></h2>
      </div>
      <p>A mix of full-stack applications and interactive web experiences.</p>
    </div>
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.title}>
          <div className="project-card-top">
            <span className="project-number">{project.number}</span>
            <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`} className="project-arrow">↗</a>
          </div>
          <div className="project-card-copy">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
          <div className="tag-list">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;

