import React, { useState } from 'react';
import { FaCheckCircle, FaLightbulb, FaHandshake, FaChartLine, FaAward } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [logoError, setLogoError] = useState(false);
  const highlights = [
    {
      icon: <FaLightbulb />,
      title: 'Innovation First',
      description: 'Cutting-edge solutions using latest technologies'
    },
    {
      icon: <FaHandshake />,
      title: 'Client Partnership',
      description: 'Collaborative approach from concept to launch'
    },
    {
      icon: <FaChartLine />,
      title: 'Business Growth',
      description: 'Solutions that drive measurable results'
    },
    {
      icon: <FaAward />,
      title: 'Quality Assured',
      description: 'Industry best practices in every project'
    }
  ];

  const values = [
    'High-performance & scalable solutions',
    'Visually engaging designs',
    'Intuitive user experiences',
    'Future-ready architecture',
    'Transparent communication',
    'On-time delivery'
  ];

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Left Content */}
          <div className="about-content" data-aos="fade-right">
            <div className="section-header text-left">
              <span className="section-subtitle">About Us</span>
              <h2 className="section-title">
                Your Trusted <span>Digital Transformation</span> Partner
              </h2>
            </div>

            <p className="about-description">
              <strong>Dhiva Deva IT Solutions</strong> is a forward-thinking IT services company
              focused on building powerful digital experiences that drive business growth. We provide
              end-to-end solutions in web development, mobile application development, custom software,
              and digital transformation.
            </p>

            <p className="about-description">
              With a strong foundation in the latest technologies and industry best practices, we design
              and develop high-performance, scalable, and visually engaging solutions. Our approach blends
              innovation, strategy, and creativity to deliver products that are not only functional but
              also intuitive and future-ready.
            </p>

            <div className="about-values">
              <h4>What We Deliver:</h4>
              <ul className="values-list">
                {values.map((value, index) => (
                  <li key={index}>
                    <FaCheckCircle className="check-icon" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-cta">
              <button className="btn btn-primary" onClick={() => {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
              }}>
                Let's Work Together
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="about-visual" data-aos="fade-left">
            <div className="visual-wrapper">
              {/* Main Image */}
              <div className="about-image-container">
                <div className="image-frame">
                  <div className="about-image-wrapper">
                    {logoError ? (
                      <>
                        <div className="about-logo-fallback">
                          <span className="about-logo-icon">DD</span>
                        </div>
                        <span className="about-company-name">Dhiva Deva IT Solutions</span>
                      </>
                    ) : (
                      <img
                        src="/images/logo.png"
                        alt="Dhiva Deva IT Solutions"
                        className="about-logo-image"
                        onError={() => setLogoError(true)}
                      />
                    )}
                    <span className="about-tagline">Excellence in Every Pixel</span>
                  </div>
                  <div className="frame-decoration"></div>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="experience-badge">
                <span className="exp-number">5+</span>
                <span className="exp-text">Years of Excellence</span>
              </div>

              {/* Highlights Grid */}
              <div className="highlights-grid">
                {highlights.map((item, index) => (
                  <div className="highlight-card" key={index}>
                    <div className="highlight-icon">{item.icon}</div>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="about-bg-decoration">
        <div className="decoration-circle"></div>
      </div>
    </section>
  );
};

export default About;
