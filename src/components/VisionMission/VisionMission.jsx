import React from 'react';
import { FaEye, FaBullseye, FaGem, FaHeart, FaUsers, FaStar } from 'react-icons/fa';
import './VisionMission.css';

const VisionMission = () => {
  const coreValues = [
    {
      icon: <FaGem />,
      title: 'Integrity',
      description: 'Honesty and transparency in all our dealings'
    },
    {
      icon: <FaHeart />,
      title: 'Excellence',
      description: 'Commitment to delivering outstanding quality'
    },
    {
      icon: <FaUsers />,
      title: 'Collaboration',
      description: 'Working together to achieve shared goals'
    },
    {
      icon: <FaStar />,
      title: 'Innovation',
      description: 'Embracing change and creative solutions'
    }
  ];

  return (
    <section className="vision-mission section" id="vision-mission">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-subtitle">Our Purpose</span>
          <h2 className="section-title">
            Driven by <span>Vision</span>, Guided by <span>Mission</span>
          </h2>
        </div>

        <div className="vm-grid">
          {/* Vision Card */}
          <div className="vm-card vision-card" data-aos="fade-right">
            <div className="vm-icon-wrapper">
              <div className="vm-icon">
                <FaEye />
              </div>
              <div className="vm-icon-bg"></div>
            </div>
            <div className="vm-content">
              <h3>Our Vision</h3>
              <p className="vm-tagline">Where Innovation Meets Technology</p>
              <p className="vm-description">
                To be a globally recognized leader in IT solutions, empowering businesses
                of all sizes to achieve their full potential through innovative technology.
                We envision a world where every business, regardless of its size or industry,
                has access to world-class digital solutions that drive growth, efficiency,
                and success.
              </p>
              <div className="vm-highlight">
                <span className="highlight-label">Goal 2030</span>
                <span className="highlight-text">1000+ Global Clients Empowered</span>
              </div>
            </div>
          </div>

          {/* Mission Card */}
          <div className="vm-card mission-card" data-aos="fade-left">
            <div className="vm-icon-wrapper">
              <div className="vm-icon mission">
                <FaBullseye />
              </div>
              <div className="vm-icon-bg mission"></div>
            </div>
            <div className="vm-content">
              <h3>Our Mission</h3>
              <p className="vm-tagline">Smart Technology for Modern Businesses</p>
              <p className="vm-description">
                To empower businesses through smart technology, helping them stay competitive,
                agile, and successful in a rapidly changing digital landscape. We are committed
                to delivering high-quality, scalable, and innovative solutions that simplify
                processes, create real value, and drive measurable results for our clients.
              </p>
              <ul className="mission-points">
                <li>Deliver excellence in every project</li>
                <li>Build lasting client partnerships</li>
                <li>Drive innovation and continuous improvement</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="core-values" data-aos="fade-up">
          <h3 className="values-title">Our Core Values</h3>
          <p className="values-subtitle">
            At Dhiva Deva IT Solutions, these values are at the heart of everything we do
          </p>
          <div className="values-grid">
            {coreValues.map((value, index) => (
              <div className="value-card" key={index} data-aos="zoom-in" data-aos-delay={index * 100}>
                <div className="value-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="vm-background">
        <div className="vm-bg-gradient"></div>
        <div className="vm-bg-pattern"></div>
      </div>
    </section>
  );
};

export default VisionMission;
