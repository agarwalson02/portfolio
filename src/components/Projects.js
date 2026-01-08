import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaCode, FaPython, FaBrain, FaChartLine, FaExternalLinkAlt } from 'react-icons/fa';
import projectsData from '../data/projects.json';
import './Projects.css';

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const getIcon = (title) => {
    switch (title) {
      case 'E-Commerce Platform': return <FaCode />;
      case 'Data Analytics Dashboard': return <FaPython />;
      case 'AI Chatbot Assistant': return <FaBrain />;
      case 'Predictive Analytics System': return <FaChartLine />;
      default: return <FaCode />;
    }
  };

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projectsData.length) % projectsData.length);
  };

  const currentProject = projectsData[currentIndex];

  return (
    <section className="projects-section" id="projects">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-title"
      >
        Featured Projects
      </motion.h2>

      <div className="carousel-container">
        <button className="carousel-btn prev" onClick={prevProject}>
          <FaChevronLeft />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="project-card"
            style={{ background: currentProject.gradient }}
          >
            <div className="project-overlay"></div>
            <div className="project-content">
              <div className="project-icon">
                {getIcon(currentProject.title)}
              </div>
              <div className="project-category">{currentProject.category}</div>
              <h3 className="project-title">{currentProject.title}</h3>
              <p className="project-description">{currentProject.description}</p>
              <div className="project-tech">
                {currentProject.tech.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-actions">
                <Link to={`/project/${currentProject.id}`} className="view-details-btn">
                  View Details <FaExternalLinkAlt />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <button className="carousel-btn next" onClick={nextProject}>
          <FaChevronRight />
        </button>
      </div>

      <div className="carousel-indicators">
        {projectsData.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;

