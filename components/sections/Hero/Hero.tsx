import React, { useEffect, useRef, useState } from 'react';
import Typed from 'typed.js';
import SocialIcons from '../../ui/SocialIcons';
import heroVideo from '../../../src/assets/img/backdrop2i.mp4';
import './Hero.css';

interface HeroProps {
  onHeroExit?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onHeroExit }) => {
  const typedElement = useRef<HTMLSpanElement>(null);
  const typedInstance = useRef<Typed | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  useEffect(() => {
    // Initialize Typed.js
    if (!typedElement.current) return;

    typedInstance.current = new Typed(typedElement.current, {
      strings: [
        "I'm Babajide Fagoroye",
        "Data Analyst",
        "Data Scientist",
        "Designer",
        "Freelancer"
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      startDelay: 1000,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => typedInstance.current?.destroy();
  }, []);

  useEffect(() => {
    // Set up intersection observer to detect when hero leaves viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
        if (!entry.isIntersecting && onHeroExit) {
          onHeroExit();
        }
      },
      {
        threshold: 0.5, // Trigger when 50% of hero is out of view
      }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, [onHeroExit]);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="hero" 
      ref={heroRef}
      data-hero-visible={isHeroVisible}
    >
      {/* Video Background - Bright version */}
      <div className="hero-video bright-video">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlayThrough={() => setVideoLoaded(true)}
          className={videoLoaded ? 'video-loaded' : ''}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </div>

      {/* Light overlay - reduced opacity for brightness */}
      <div className="hero-overlay-light"></div>

      {/* Hero Content - Bottom Left Positioned */}
      <div className="container">
        <div className="hero-content-bottom-left">
          <div className="hero-text-wrapper">
            <h1 className="hero-title">
              <span ref={typedElement}></span>
            </h1>
            <p className="hero-subtitle">
              Data Analyst, Data Scientist, Designer, Freelancer
            </p>
            <SocialIcons />
          </div>

          {/* Scroll Down Indicator */}
          <button 
            className="scroll-down-btn"
            onClick={scrollToAbout}
            aria-label="Scroll down to next section"
          >
            <span className="scroll-text">Explore More</span>
            <div className="scroll-arrow">
              <i className="bi bi-chevron-down"></i>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;