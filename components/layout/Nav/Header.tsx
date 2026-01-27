import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

interface HeaderProps {
  hideOnHero?: boolean;
}

const Header: React.FC<HeaderProps> = ({ hideOnHero = true }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrolled(scrollPosition > 50);

      // Detect active section
      const sections = ['hero', 'about', 'portfolio', 'journal', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    // Listen for hero visibility from custom event
    const handleHeroVisibility = (event: CustomEvent) => {
      setIsHeroVisible(event.detail.isVisible);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hero-visibility', handleHeroVisibility as EventListener);

    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hero-visibility', handleHeroVisibility as EventListener);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'hero', label: 'Home', icon: 'bi-house-door' },
    { id: 'about', label: 'About', icon: 'bi-person' },
    { id: 'portfolio', label: 'Portfolio', icon: 'bi-briefcase' },
    { id: 'journal', label: 'Blog', icon: 'bi-journal-text' },
    { id: 'contact', label: 'Contact', icon: 'bi-envelope' },
  ];

  // Hide header if hero is visible and hideOnHero is true
  const shouldHide = hideOnHero && isHeroVisible && !scrolled;

  return (
    <>
      <header className={`modern-header ${scrolled ? 'scrolled' : ''} ${shouldHide ? 'hidden' : ''}`}>
        <div className="header-container">
          <div className="header-wrapper">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('hero')}
              className="logo-button"
              aria-label="Go to home"
            >
              <div className="logo-modern">
                <img src="/img/Babs_Logo.png" alt="Babajide Fagoroye" />
                <div className="logo-glow"></div>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="nav-desktop">
              <ul className="nav-list-modern">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={`nav-link-modern ${activeSection === item.id ? 'active' : ''}`}
                      aria-label={`Navigate to ${item.label}`}
                    >
                      <span className="nav-link-text">{item.label}</span>
                      <span className="nav-link-indicator"></span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CTA Button (Desktop) */}
            <div className="header-actions">
              <button
                onClick={() => scrollToSection('contact')}
                className="cta-button-header"
              >
                <span>Let's Talk</span>
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              <span className={`hamburger-modern ${mobileMenuOpen ? 'active' : ''}`}>
                <span className="line line-1"></span>
                <span className="line line-2"></span>
                <span className="line line-3"></span>
              </span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        {scrolled && (
          <div className="scroll-progress">
            <div
              className="scroll-progress-bar"
              style={{
                width: `${(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%`
              }}
            ></div>
          </div>
        )}
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-overlay ${mobileMenuOpen ? 'active' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      ></div>

      {/* Mobile Menu */}
      <div className={`mobile-menu-modern ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <div className="mobile-menu-logo">
            <img src="/img/Babs_Logo.png" alt="Babajide Fagoroye" />
          </div>
          <button
            className="mobile-menu-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <nav className="mobile-menu-nav">
          <ul className="mobile-nav-list-modern">
            {navItems.map((item, index) => (
              <li
                key={item.id}
                className="mobile-nav-item-modern"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`mobile-nav-link-modern ${activeSection === item.id ? 'active' : ''}`}
                >
                  <span className="mobile-nav-icon">
                    <i className={`bi ${item.icon}`}></i>
                  </span>
                  <span className="mobile-nav-text">{item.label}</span>
                  <span className="mobile-nav-arrow">
                    <i className="bi bi-chevron-right"></i>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu-footer">
          <button
            onClick={() => scrollToSection('contact')}
            className="mobile-cta-button"
          >
            <i className="bi bi-envelope"></i>
            <span>Get In Touch</span>
          </button>

          <div className="mobile-menu-social">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link-mobile">
              <i className="bi bi-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link-mobile">
              <i className="bi bi-linkedin"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link-mobile">
              <i className="bi bi-twitter"></i>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;