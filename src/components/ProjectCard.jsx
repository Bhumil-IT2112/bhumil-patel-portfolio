import React from 'react';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const ProjectCard = ({ project }) => (
  <div className="project-card">
    {/* Left: content */}
    <div className="project-card-body">
      <div className="project-header">
        <h3 className="project-title">{project.title}</h3>
        {project.status === 'Currently Working' && (
          <span className="badge-inprogress">In Progress</span>
        )}
      </div>

      <p className="project-desc">{project.description}</p>

      <div className="tech-tags">
        {project.technologies.map(t => <span className="tech-tag" key={t}>{t}</span>)}
      </div>

      <div className="project-links">
        <span className="project-link project-link-disabled">
          <GithubIcon /> Source Code
        </span>
        <span className="project-link project-link-disabled">
          <ExternalLinkIcon /> Live Demo
        </span>
      </div>
    </div>

    {/* Right: thumbnail */}
    <div className="project-card-thumb">
      {project.image
        ? <img src={project.image} alt={project.title} />
        : <span>Preview</span>
      }
    </div>
  </div>
);

export default ProjectCard;
