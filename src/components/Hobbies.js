import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaPenFancy, FaFutbol, FaPalette, FaCamera } from 'react-icons/fa';
import './Hobbies.css';

const Hobbies = () => {
  const hobbies = [
    {
      name: 'Instagram',
      icon: <FaInstagram />,
      description: 'Sharing moments',
      gradient: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)'
    },
    {
      name: 'Blog',
      icon: <FaPenFancy />,
      description: 'Writing stories',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      name: 'Sports',
      icon: <FaFutbol />,
      description: 'Staying active',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      name: 'Sketching',
      icon: <FaPalette />,
      description: 'Creative art',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      name: 'Photography',
      icon: <FaCamera />,
      description: 'Capturing life',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  return (
    <section className="hobbies-section" id="hobbies">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-title"
      >
        My Hobbies & Interests
      </motion.h2>

      <div className="hobbies-grid">
        {hobbies.map((hobby, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="hobby-card"
            style={{ background: hobby.gradient }}
          >
            <div className="hobby-overlay"></div>
            <div className="hobby-content">
              <div className="hobby-icon-wrapper">
                <div className="hobby-icon">
                  {hobby.icon}
                </div>
              </div>
              <div className="hobby-text">
                <h3 className="hobby-name">{hobby.name}</h3>
                <p className="hobby-description">{hobby.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hobbies;
