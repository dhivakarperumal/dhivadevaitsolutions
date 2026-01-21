import React, { useEffect } from 'react';
import { FaArrowRight, FaPlay, FaCode, FaMobile, FaCloud, FaRocket } from 'react-icons/fa';
import { useStats } from '../../firebase/useFirebaseData';
import './Hero.css';

// Fallback stats data
const fallbackStats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '50+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' }
];

const Hero = () => {
  const { stats } = useStats(fallbackStats);

  useEffect(() => {
    // Initialize AOS if available
    if (window.AOS) {
      window.AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-out-cubic'
      });
    }
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero">
      {/* Animated Background Elements */}
      <div className="hero-bg-elements">
        <div className="bg-gradient"></div>
        <div className="bg-pattern"></div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>

      <div className="container hero-container">
        <div className="hero-content" data-aos="fade-up">
          <div className="hero-badge">
            <FaRocket className="badge-icon" />
            <span>Smart Technology for Modern Businesses</span>
          </div>

          <h1 className="hero-title">
            Transforming Ideas into
            <span className="highlight"> Digital Excellence</span>
          </h1>

          <p className="hero-subtitle">
            We provide end-to-end solutions in web development, mobile application
            development, custom software, and digital transformation, tailored to
            meet the evolving needs of modern businesses.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
              Start Your Project
              <FaArrowRight />
            </button>
            <button className="btn btn-glass" onClick={() => scrollToSection('services')}>
              <FaPlay className="play-icon" />
              Explore Services
            </button>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <React.Fragment key={index}>
                {index > 0 && <div className="stat-divider"></div>}
                <div className="stat-item">
                  <span className="stat-number">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual" data-aos="fade-left" data-aos-delay="200">
          <div className="visual-card main-card">
            <div className="card-glow"></div>
            <div className="card-content">
              <div className="code-window">
                <div className="window-header">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="code-content">
                  <div className="code-line">
                    <span className="keyword">const</span>
                    <span className="variable"> solution</span> =
                    <span className="string"> "innovative"</span>;
                  </div>
                  <div className="code-line">
                    <span className="keyword">function</span>
                    <span className="function"> transform</span>
                    <span className="bracket">(</span>
                    <span className="param">ideas</span>
                    <span className="bracket">)</span> {'{'}
                  </div>
                  <div className="code-line indent">
                    <span className="keyword">return</span>
                    <span className="variable"> digitalExcellence</span>;
                  </div>
                  <div className="code-line">{'}'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Service Cards */}
          <div className="floating-card card-1">
            <FaCode className="floating-icon" />
            <span>Web Development</span>
          </div>
          <div className="floating-card card-2">
            <FaMobile className="floating-icon" />
            <span>Mobile Apps</span>
          </div>
          <div className="floating-card card-3">
            <FaCloud className="floating-icon" />
            <span>Cloud Solutions</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator" onClick={() => scrollToSection('about')}>
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
