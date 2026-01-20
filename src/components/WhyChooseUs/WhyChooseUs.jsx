import React from 'react';
import {
  FaUserTie,
  FaCogs,
  FaShieldAlt,
  FaHeadset,
  FaLightbulb,
  FaTrophy
} from 'react-icons/fa';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <FaUserTie />,
      title: 'Expert Team',
      description: 'Our team of certified professionals brings years of experience across diverse technologies and industries.',
      number: '01'
    },
    {
      icon: <FaCogs />,
      title: 'Tailored Solutions',
      description: 'We don\'t believe in one-size-fits-all. Every solution is customized to meet your specific business requirements.',
      number: '02'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality control ensure that every product we deliver is reliable, secure, and bug-free.',
      number: '03'
    },
    {
      icon: <FaHeadset />,
      title: '24/7 Support',
      description: 'Our dedicated support team is always available to help you with any questions or issues that may arise.',
      number: '04'
    },
    {
      icon: <FaLightbulb />,
      title: 'Innovative Approach',
      description: 'We stay ahead of the curve with cutting-edge technologies and innovative solutions that drive results.',
      number: '05'
    },
    {
      icon: <FaTrophy />,
      title: 'Proven Track Record',
      description: 'With 150+ successful projects and 50+ satisfied clients, our results speak for themselves.',
      number: '06'
    }
  ];

  const stats = [
    { value: '150+', label: 'Projects Completed' },
    { value: '50+', label: 'Happy Clients' },
    { value: '99%', label: 'Client Satisfaction' },
    { value: '5+', label: 'Years Experience' }
  ];

  return (
    <section className="why-choose-us section" id="why-choose-us">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-subtitle">Why Choose Us</span>
          <h2 className="section-title">
            Your Success is Our <span>Priority</span>
          </h2>
          <p className="section-description">
            We believe technology should simplify processes and create real value.
            Here's what sets us apart from the competition.
          </p>
        </div>

        <div className="why-choose-grid">
          {/* Reasons Grid */}
          <div className="reasons-container">
            {reasons.map((reason, index) => (
              <div
                className="reason-card"
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="reason-number">{reason.number}</div>
                <div className="reason-icon">{reason.icon}</div>
                <div className="reason-content">
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section" data-aos="fade-up">
          <div className="stats-container">
            {stats.map((stat, index) => (
              <div className="stat-box" key={index}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="trust-section" data-aos="fade-up">
          <h4>Trusted Technologies We Work With</h4>
          <div className="tech-stack">
            <div className="tech-item">React</div>
            <div className="tech-item">Node.js</div>
            <div className="tech-item">Python</div>
            <div className="tech-item">AWS</div>
            <div className="tech-item">Firebase</div>
            <div className="tech-item">MongoDB</div>
            <div className="tech-item">Flutter</div>
            <div className="tech-item">Angular</div>
          </div>
        </div>
      </div>

      {/* Background */}
      <div className="why-choose-bg">
        <div className="bg-gradient-overlay"></div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
