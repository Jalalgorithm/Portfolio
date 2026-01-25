// PortfolioItem.tsx
import React, { useState, useRef } from 'react';
import { Project } from '../../../src/types/types';
import './Portfolio.css';

interface PortfolioItemProps {
  item: Project;
  onViewDetails: () => void;
}

const PortfolioItem: React.FC<PortfolioItemProps> = ({ item, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const handleLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.project_url) {
      window.open(item.project_url, '_blank');
    }
  };

  const getFallbackImage = () => {
    const categoryColors: Record<string, string> = {
      'web': '2196F3',
      'mobile': '4CAF50',
      'data-science': 'FF9800',
      'machine-learning': '9C27B0',
      'default': '666666'
    };
    
    const color = categoryColors[item.project_type] || categoryColors.default;
    return `https://via.placeholder.com/400x300/${color}/FFFFFF?text=${encodeURIComponent(item.title)}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  return (
    <div 
      className={`portfolio-item ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-category={item.project_type}
    >
      {/* Image Container */}
      <div className="item-image">
        {!imageError ? (
          <img 
            ref={imgRef}
            src={item.featured_image_url} 
            alt={item.title} 
            className={`portfolio-img ${imageLoaded ? 'loaded' : 'loading'}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
          />
        ) : (
          <img 
            src={getFallbackImage()} 
            alt={item.title}
            className="portfolio-img loaded"
          />
        )}
        
        {/* Loading Indicator */}
        {!imageLoaded && !imageError && (
          <div className="image-loading">
            <div className="loading-spinner"></div>
          </div>
        )}
        
        {/* Overlay on Hover */}
        <div className="image-overlay">
          <div className="overlay-content">
            <span className="item-category">
              {item.project_type}
            </span>
            <h3 className="item-title">{item.title}</h3>
            
            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                className="action-btn details-btn"
                onClick={onViewDetails}
                aria-label="View details"
              >
                <i className="bi bi-eye"></i>
              </button>
              {item.project_url && (
                <button 
                  className="action-btn link-btn"
                  onClick={handleLinkClick}
                  aria-label="Open project"
                >
                  <i className="bi bi-link"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Item Info */}
      <div className="item-info">
        <h3 className="item-title-small">{item.title}</h3>
        <div className="item-meta">
          <span className="item-category-small">{item.project_type}</span>
          <span className="item-date">{formatDate(item.completion_date)}</span>
        </div>
        <p className="item-description-small">
          {item.description.length > 100 
            ? `${item.description.substring(0, 100)}...` 
            : item.description}
        </p>
        <div className="tech-tags">
          {item.technologies_list.slice(0, 3).map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
          {item.technologies_list.length > 3 && (
            <span className="tech-tag">+{item.technologies_list.length - 3}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioItem;