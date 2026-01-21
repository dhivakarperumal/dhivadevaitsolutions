import React from 'react';
import {
  FaCode,
  FaMobileAlt,
  FaCloud,
  FaShoppingCart,
  FaPalette,
  FaDatabase,
  FaRocket,
  FaChartBar,
  FaArrowRight,
  FaSpinner
} from 'react-icons/fa';
import { useServices } from '../../firebase/useFirebaseData';
import './Services.css';

// Icon mapping for Firebase data
const iconMap = {
  FaCode: <FaCode />,
  FaMobileAlt: <FaMobileAlt />,
  FaCloud: <FaCloud />,
  FaShoppingCart: <FaShoppingCart />,
  FaPalette: <FaPalette />,
  FaDatabase: <FaDatabase />,
  FaRocket: <FaRocket />,
  FaChartBar: <FaChartBar />
};

// Fallback static services data
const fallbackServices = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern frameworks like React, Angular, and Vue.js. Responsive, fast, and SEO-optimized.',
      features: ['Responsive Design', 'SEO Optimization', 'Performance Focused'],
      color: '#0066ff'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android using React Native, Flutter, and Swift.',
      features: ['iOS & Android', 'Cross-Platform', 'User-Centric Design'],
      color: '#00d4ff'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure setup, migration, and management on AWS, Azure, and Google Cloud Platform.',
      features: ['AWS / Azure / GCP', 'Scalable Architecture', '24/7 Monitoring'],
      color: '#667eea'
    },
    {
      icon: <FaShoppingCart />,
      title: 'E-Commerce Solutions',
      description: 'Complete online store solutions with payment integration, inventory management, and analytics dashboards.',
      features: ['Payment Gateway', 'Inventory System', 'Analytics Dashboard'],
      color: '#f5576c'
    },
    {
      icon: <FaPalette />,
      title: 'UI/UX Design',
      description: 'User-centered design that combines aesthetics with functionality. Wireframing, prototyping, and visual design.',
      features: ['User Research', 'Wireframing', 'Visual Design'],
      color: '#764ba2'
    },
    {
      icon: <FaDatabase />,
      title: 'Custom Software',
      description: 'Tailor-made software solutions designed to address your unique business challenges and requirements.',
      features: ['Bespoke Solutions', 'System Integration', 'Maintenance Support'],
      color: '#f093fb'
    },
    {
      icon: <FaRocket />,
      title: 'Digital Transformation',
      description: 'Modernize your business processes with digital tools, automation, and innovative technology solutions.',
      features: ['Process Automation', 'Digital Strategy', 'Legacy Modernization'],
      color: '#4facfe'
    },
    {
      icon: <FaChartBar />,
      title: 'Data Analytics',
      description: 'Turn your data into actionable insights with business intelligence, reporting, and data visualization.',
      features: ['BI Dashboards', 'Data Visualization', 'Predictive Analytics'],
      color: '#43e97b'
    }
];

const Services = () => {
  const { services: firebaseServices, loading } = useServices(fallbackServices);

  // Map Firebase data to include proper icon components
  const services = firebaseServices.map(service => ({
    ...service,
    icon: service.iconName ? (iconMap[service.iconName] || <FaCode />) : service.icon
  }));

  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-subtitle">Our Services</span>
          <h2 className="section-title">
            Comprehensive <span>IT Solutions</span> for Your Business
          </h2>
          <p className="section-description">
            From concept to deployment, we offer end-to-end services to help you
            build, grow, and transform your digital presence.
          </p>
        </div>

        <div className="services-grid">
          {loading ? (
            <div className="services-loading">
              <FaSpinner className="spinner" />
              <span>Loading services...</span>
            </div>
          ) : services.map((service, index) => (
            <div
              className="service-card"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              style={{ '--accent-color': service.color }}
            >
              <div className="service-icon" style={{ background: `${service.color}15` }}>
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className="service-link">
                Learn More <FaArrowRight />
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="services-cta" data-aos="fade-up">
          <div className="cta-content">
            <h3>Need a Custom Solution?</h3>
            <p>Let's discuss how we can help transform your business with tailored technology solutions.</p>
          </div>
          <button className="btn btn-primary" onClick={() => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
          }}>
            Get Free Consultation <FaArrowRight />
          </button>
        </div>
      </div>

      {/* Background Elements */}
      <div className="services-bg">
        <div className="bg-shape bg-shape-1"></div>
        <div className="bg-shape bg-shape-2"></div>
      </div>
    </section>
  );
};

export default Services;
