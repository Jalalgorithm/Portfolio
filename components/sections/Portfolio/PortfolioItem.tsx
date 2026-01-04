import React, { useState, useRef } from 'react';
import { PortfolioItem as PortfolioItemType } from './types';
import './Portfolio.css';

interface PortfolioItemProps {
  item: PortfolioItemType;
}

const PortfolioItem: React.FC<PortfolioItemProps> = ({ item }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Get category label
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'visualization':
        return 'Visualization';
      case 'machine-learning':
        return 'Machine Learning';
      case 'deep-learning':
        return 'Deep Learning';
      default:
        return category;
    }
  };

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
    setImageLoaded(true); // Mark as loaded even if error
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDetails(!showDetails);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Quick view:', item.title);
  };

  // Get fallback image URL
  const getFallbackImage = () => {
    // You can use different placeholder images based on category
    const categoryColors: Record<string, string> = {
      'visualization': '4CAF50',
      'machine-learning': '2196F3',
      'deep-learning': '9C27B0'
    };
    
    const color = categoryColors[item.category] || '666666';
    return `https://via.placeholder.com/400x300/${color}/FFFFFF?text=${encodeURIComponent(item.title)}`;
  };

  return (
    <div 
      className={`portfolio-item ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-category={item.category}
    >
      {/* Image Container */}
      <div className="item-image">
        {!imageError ? (
          <img 
            ref={imgRef}
            src={item.image} 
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
              {getCategoryLabel(item.category)}
            </span>
            <h3 className="item-title">{item.title}</h3>
            
            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                className="action-btn quick-view-btn"
                onClick={handleQuickView}
                aria-label="Quick view"
              >
                <i className="bi bi-eye"></i>
              </button>
              <button 
                className="action-btn details-btn"
                onClick={handleViewDetails}
                aria-label="View details"
              >
                <i className="bi bi-plus"></i>
              </button>
              <button 
                className="action-btn link-btn"
                onClick={() => window.open(item.details?.url || '#', '_blank')}
                aria-label="Open project"
              >
                <i className="bi bi-link"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of the component remains the same... */}
    </div>
  );
};

export default PortfolioItem;