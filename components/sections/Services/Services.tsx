import React, { useState, useEffect } from 'react';
import './Services.css';

interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  color: string;
  gradient: string;
  details: string[];
}

interface Stat {
  label: string;
  value: number;
  suffix: string;
}

const ServicesEnhanced: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      icon: 'bi bi-bar-chart',
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights',
      color: '#18d26e',
      gradient: 'linear-gradient(135deg, #18d26e 0%, #0fa858 100%)',
      details: [
        'Data Cleaning & Preparation',
        'Statistical Analysis',
        'Data Visualization',
        'Dashboard Creation',
        'Predictive Analytics'
      ]
    },
    {
      id: 2,
      icon: 'bi bi-file-text',
      title: 'Content Writing',
      description: 'Technical content with clarity and precision',
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      details: [
        'Technical Documentation',
        'Data Analysis Reports',
        'Blog Posts & Articles',
        'Research Papers',
        'Case Studies'
      ]
    },
    {
      id: 3,
      icon: 'bi bi-palette',
      title: 'Graphics Design',
      description: 'Compelling visual designs that communicate effectively',
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      details: [
        'UI/UX Design',
        'Infographics',
        'Brand Identity',
        'Data Visualization',
        'Marketing Materials'
      ]
    },
    {
      id: 4,
      icon: 'bi bi-database-add',
      title: 'Database Management',
      description: 'Efficient data storage and management solutions',
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      details: [
        'Database Design',
        'SQL Optimization',
        'Data Migration',
        'Backup & Recovery',
        'Performance Tuning'
      ]
    },
    {
      id: 5,
      icon: 'bi bi-cloud-fog',
      title: 'Cloud Architecture',
      description: 'Scalable cloud solutions for data management',
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      details: [
        'Cloud Migration',
        'AWS/Azure Solutions',
        'Data Warehousing',
        'Serverless Architecture',
        'Cost Optimization'
      ]
    },
    {
      id: 6,
      icon: 'bi bi-search',
      title: 'Research & Analysis',
      description: 'In-depth analysis for educational and industry needs',
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      details: [
        'Market Research',
        'Competitive Analysis',
        'Academic Research',
        'Feasibility Studies',
        'Trend Analysis'
      ]
    }
  ];

  const stats: Stat[] = [
    { label: 'Projects Completed', value: 50, suffix: '+' },
    { label: 'Years Experience', value: 5, suffix: '+' },
    { label: 'Satisfied Clients', value: 30, suffix: '+' },
    { label: 'Data Sources', value: 15, suffix: '+' }
  ];

  const [activeService, setActiveService] = useState<Service | null>(null);
  const [animatedStats, setAnimatedStats] = useState<Stat[]>(
    stats.map(stat => ({ ...stat, value: 0 }))
  );

  useEffect(() => {
    // Animate stats
    const duration = 2000;
    const steps = 60;
    const increment = stats.map(stat => stat.value / steps);
    
    let currentStep = 0;
    const timer = setInterval(() => {
      if (currentStep < steps) {
        setAnimatedStats(prev => 
          prev.map((stat, index) => ({
            ...stat,
            value: Math.min(
              Math.floor(increment[index] * (currentStep + 1)),
              stats[index].value
            )
          }))
        );
        currentStep++;
      } else {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const handleServiceClick = (service: Service) => {
    setActiveService(activeService?.id === service.id ? null : service);
  };

  return (
    <section id="services" className="services-enhanced section">
      <div className="container">
        {/* Header */}
        <div className="services-header">
          <h2 className="section-title">Professional Services</h2>
          <p className="services-subtitle">
            Comprehensive data and design solutions to drive your success
          </p>
        </div>

        {/* Stats Section */}
        <div className="services-stats">
          {animatedStats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">
                {stat.value}
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="services-grid-enhanced">
          {services.map((service) => (
            <div
              key={service.id}
              className={`service-card-enhanced ${
                activeService?.id === service.id ? 'active' : ''
              }`}
              onClick={() => handleServiceClick(service)}
            >
              <div 
                className="service-header"
                style={{ background: service.gradient }}
              >
                <div className="service-icon-wrapper">
                  <i className={`${service.icon} service-icon`}></i>
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-indicator">
                  <i className="bi bi-chevron-down"></i>
                </div>
              </div>
              
              <div className="service-details">
                <ul className="details-list">
                  {service.details.map((detail, index) => (
                    <li key={index} className="detail-item">
                      <i className="bi bi-check-circle"></i>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <div className="service-cta">
                  <button className="cta-button">
                    Learn More
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="services-cta">
          <h3 className="cta-title">Ready to Transform Your Data?</h3>
          <p className="cta-text">
            Let's work together to turn your data into actionable insights
          </p>
          <div className="cta-buttons">
            <a href="#contact" className="primary-cta">
              Start a Project
            </a>
            <a href="#portfolio" className="secondary-cta">
              View Portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesEnhanced;