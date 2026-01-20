import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaPhone, FaEnvelope, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'auto';
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      closeMobileMenu();
    }
  };

  // Logo component with fallback
  const Logo = ({ className }) => {
    if (logoError) {
      return (
        <div className="logo-fallback">
          <span className="logo-icon">DD</span>
          <div className="logo-text">
            <span className="logo-name">Dhiva Deva</span>
            <span className="logo-tagline">IT Solutions</span>
          </div>
        </div>
      );
    }
    return (
      <img
        src="/images/logo.png"
        alt="Dhiva Deva IT Solutions"
        className={className}
        onError={() => setLogoError(true)}
      />
    );
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-left">
            <a href="tel:+919876543210" className="top-bar-item">
              <FaPhone />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@dhivadevait.com" className="top-bar-item">
              <FaEnvelope />
              <span>info@dhivadevait.com</span>
            </a>
          </div>
          <div className="top-bar-center">
            <span className="tagline">INNOVATE. BUILD. GROW.</span>
          </div>
          <div className="top-bar-right">
            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebook />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar">
        <div className="container navbar-content">
          {/* Logo */}
          <div className="logo" onClick={() => scrollToSection('hero')} role="button" tabIndex={0}>
            <Logo className="logo-image" />
          </div>

          {/* Desktop Navigation */}
          <ul className="nav-links">
            <li>
              <button onClick={() => scrollToSection('hero')} className="nav-link">Home</button>
            </li>
            <li>
              <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
            </li>
            <li>
              <button onClick={() => scrollToSection('services')} className="nav-link">Services</button>
            </li>
            <li>
              <button onClick={() => scrollToSection('why-choose-us')} className="nav-link">Why Us</button>
            </li>
            <li>
              <button onClick={() => scrollToSection('vision-mission')} className="nav-link">Vision</button>
            </li>
            <li>
              <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
            </li>
          </ul>

          {/* CTA Button */}
          <button className="nav-cta" onClick={() => scrollToSection('contact')}>
            Get Started
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={closeMobileMenu}></div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <Logo className="mobile-logo-image" />
        </div>

        <ul className="mobile-nav-links">
          <li><button onClick={() => scrollToSection('hero')}>Home</button></li>
          <li><button onClick={() => scrollToSection('about')}>About</button></li>
          <li><button onClick={() => scrollToSection('services')}>Services</button></li>
          <li><button onClick={() => scrollToSection('why-choose-us')}>Why Us</button></li>
          <li><button onClick={() => scrollToSection('vision-mission')}>Vision</button></li>
          <li><button onClick={() => scrollToSection('contact')}>Contact</button></li>
        </ul>

        <button className="mobile-cta" onClick={() => scrollToSection('contact')}>
          Get Started
        </button>

        <div className="mobile-contact-info">
          <a href="tel:+919876543210">
            <FaPhone /> +91 98765 43210
          </a>
          <a href="mailto:info@dhivadevait.com">
            <FaEnvelope /> info@dhivadevait.com
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
