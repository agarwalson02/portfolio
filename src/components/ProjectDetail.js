import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaArrowLeft } from 'react-icons/fa';
import projectsData from '../data/projects.json';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="not-found">
        <h2>Project not found</h2>
        <Link to="/" className="back-link"><FaArrowLeft /> Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="project-detail-page">
      <nav className="project-nav">
        <Link to="/" className="back-button">
          <FaArrowLeft /> Back to Portfolio
        </Link>
      </nav>

      <header className="project-header" style={{ background: project.gradient }}>
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="title"
          >
            {project.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="category"
          >
            {project.category}
          </motion.p>
        </div>
      </header>

      <main className="project-main container">
        <div className="project-grid">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="project-info"
          >
            <section className="info-section">
              <h2>About the Project</h2>
              <div className="long-description">
                {project.longDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line.startsWith('**') ? <strong>{line.replace(/\*\*/g, '')}</strong> : line}
                      <br />
                    </React.Fragment>
                  ))}</p>
                ))}
              </div>
            </section>

            <section className="info-section">
              <h2>Tech Stack</h2>
              <div className="tech-tags">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag">{t}</span>
                ))}
              </div>
            </section>

            <section className="info-section">
              <h2>Links</h2>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="github-link">
                <FaGithub /> View on GitHub
              </a>
            </section>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="project-gallery"
          >
            <h2>Gallery</h2>
            <div className="image-stack">
              {project.images.map((img, i) => (
                <div key={i} className="gallery-image-wrapper">
                   <img src={img} alt={`${project.title} screenshot ${i + 1}`} className="gallery-image" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;
