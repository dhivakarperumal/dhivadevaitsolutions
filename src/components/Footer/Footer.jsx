import React, { useState } from 'react';
import {
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
  FaHeart,
  FaCheckCircle,
  FaSpinner
} from 'react-icons/fa';
import { db } from '../../firebase/config';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [logoError, setLogoError] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState({ type: '', message: '' });

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubscribing(true);
    setSubscribeStatus({ type: '', message: '' });

    try {
      // Check if email already exists
      const q = query(collection(db, 'newsletter'), where('email', '==', email));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        setSubscribeStatus({ type: 'info', message: 'You are already subscribed!' });
        setIsSubscribing(false);
        return;
      }

      // Add new subscriber
      await addDoc(collection(db, 'newsletter'), {
        email: email,
        subscribedAt: serverTimestamp(),
        status: 'active'
      });

      setSubscribeStatus({ type: 'success', message: 'Successfully subscribed!' });
      setEmail('');

      // Clear message after 5 seconds
      setTimeout(() => {
        setSubscribeStatus({ type: '', message: '' });
      }, 5000);

    } catch (error) {
      console.error('Newsletter subscription error:', error);
      setSubscribeStatus({ type: 'error', message: 'Failed to subscribe. Please try again.' });
    } finally {
      setIsSubscribing(false);
    }
  };

  const quickLinks = [
    { name: 'Home', href: 'hero' },
    { name: 'About Us', href: 'about' },
    { name: 'Services', href: 'services' },
    { name: 'Why Choose Us', href: 'why-choose-us' },
    { name: 'Contact', href: 'contact' }
  ];

  const services = [
    { name: 'Web Development', href: 'services' },
    { name: 'Mobile App Development', href: 'services' },
    { name: 'Cloud Solutions', href: 'services' },
    { name: 'Custom Software', href: 'services' },
    { name: 'Digital Transformation', href: 'services' }
  ];

  const socialLinks = [
    { icon: <FaLinkedin />, url: 'https://linkedin.com', name: 'LinkedIn' },
    { icon: <FaTwitter />, url: 'https://twitter.com', name: 'Twitter' },
    { icon: <FaFacebook />, url: 'https://facebook.com', name: 'Facebook' },
    { icon: <FaInstagram />, url: 'https://instagram.com', name: 'Instagram' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-column company-info">
              <div className="footer-logo">
                {logoError ? (
                  <div className="footer-logo-fallback">
                    <span className="footer-logo-icon">DD</span>
                    <div className="footer-logo-text">
                      <span className="footer-logo-name">Dhiva Deva</span>
                      <span className="footer-logo-tagline">IT Solutions</span>
                    </div>
                  </div>
                ) : (
                  <img
                    src="/logo.png"
                    alt="Dhiva Deva IT Solutions"
                    className="footer-logo-image"
                    onError={() => setLogoError(true)}
                  />
                )}
              </div>
              <p className="company-description">
                Transforming ideas into digital excellence. We provide end-to-end IT solutions
                tailored to meet the evolving needs of modern businesses.
              </p>
              <div className="footer-contact-info">
                <a href="tel:+918940450960" className="contact-item">
                  <FaPhone />
                  <span>+91 89404 50960</span>
                </a>
                <a href="mailto:dhivadeva82@gmail.com" className="contact-item">
                  <FaEnvelope />
                  <span>dhivadeva82@gmail.com</span>
                </a>
                <div className="contact-item">
                  <FaMapMarkerAlt />
                  <span>Ambur, Tirupattur - 635802</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button onClick={() => scrollToSection(link.href)}>{link.name}</button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-column">
              <h4 className="footer-title">Our Services</h4>
              <ul className="footer-links">
                {services.map((service, index) => (
                  <li key={index}>
                    <button onClick={() => scrollToSection(service.href)}>{service.name}</button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="footer-column newsletter">
              <h4 className="footer-title">Stay Updated</h4>
              <p>Subscribe to our newsletter for the latest updates and insights.</p>
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isSubscribing}
                />
                <button type="submit" disabled={isSubscribing}>
                  {isSubscribing ? <FaSpinner className="spinner" /> : 'Subscribe'}
                </button>
              </form>
              {subscribeStatus.message && (
                <div className={`subscribe-message ${subscribeStatus.type}`}>
                  {subscribeStatus.type === 'success' && <FaCheckCircle />}
                  {subscribeStatus.message}
                </div>
              )}
              <div className="footer-social">
                <span>Follow Us:</span>
                <div className="social-icons">
                  {socialLinks.map((social, index) => (
                    <a
                      href={social.url}
                      key={index}
                      className="social-icon"
                      aria-label={social.name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">
              &copy; {currentYear} Dhiva Deva IT Solutions. All rights reserved. Made with{' '}
              <FaHeart className="heart-icon" /> in India.
            </p>
            <div className="footer-bottom-links">
              <button onClick={() => {}}>Privacy Policy</button>
              <button onClick={() => {}}>Terms of Service</button>
              <button onClick={() => scrollToTop()}>Sitemap</button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <button className="scroll-to-top" onClick={scrollToTop} aria-label="Scroll to top">
        <FaArrowUp />
      </button>
    </footer>
  );
};

export default Footer;
