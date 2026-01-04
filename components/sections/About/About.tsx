import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-wrapper">
          {/* Image Column */}
          <div className="about-image-col">
            <div className="image-frame">
              <div className="image-border"></div>
              <img 
                src="src/assets/img/IMG_E21211.jpg" 
                alt="Babajide Fagoroye" 
                className="about-image"
              />
            </div>
          </div>

          {/* Content Column */}
          <div className="about-content-col">
            <div className="about-content">
              <h2 className="section-title">About Me</h2>
              
              <p className="about-heading">
                Meet Babajide (Babs).
              </p>
              
              <p className="about-description">
                Babs is a data scientist and data analyst with a passion for exploring the world 
                and a desire to make the most out of life. With a love for football and a strong 
                connection to nature, Babs is not only an astute achiever but also a vocal 
                advocate for climate change.
              </p>
              
              <p className="about-description">
                As a life-long learner, Babs is always looking for ways to expand his knowledge 
                and improve his skills. This drive for self-improvement, combined with a global 
                mindset, has allowed Babs to excel in his field and make a positive impact on 
                the world around him.
              </p>
              
              <p className="about-description">
                Whether Babs is using his analytical skills to solve complex problems or traveling 
                to new and exciting destinations, he is always looking for ways to make a difference 
                and enhance the world around him. So if you're looking for someone who is dedicated, 
                driven, and determined to succeed, look no further than Babs.
              </p>

              {/* Skills/Interests Section */}
              <div className="skills-section">
                <h3 className="skills-title">Core Competencies</h3>
                <div className="skills-grid">
                  <div className="skill-item">
                    <span className="skill-icon">📊</span>
                    <span className="skill-text">Data Analytics</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">🤖</span>
                    <span className="skill-text">Machine Learning</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">🎨</span>
                    <span className="skill-text">Design Thinking</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">☁️</span>
                    <span className="skill-text">Cloud Architecture</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">📝</span>
                    <span className="skill-text">Technical Writing</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">🔍</span>
                    <span className="skill-text">Research & Analysis</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;