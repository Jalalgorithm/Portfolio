import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Social Media */}
          <div className="footer-social">
            <ul className="social-list">
              <li>
                <a href="https://facebook.com/fagoroye.jide/" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-facebook"></i>
                </a>
              </li>
              <li>
                <a href="https://www.twitter.com/phagoroye" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-twitter"></i>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/phaggy_babs/" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-instagram"></i>
                </a>
              </li>
              <li>
                <a href="#" className="medium">
                  <i className="bi bi-medium"></i>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/fagoroye-babajide-joseph" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-linkedin"></i>
                </a>
              </li>
            </ul>
          </div>

          {/* Copyright */}
          <div className="footer-copyright">
            <p>&copy; {currentYear} Babajidefagoroye. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;