import React, { useState, useEffect } from 'react';
import PortfolioItem from './PortfolioItem';
import { PortfolioFilter } from './types';
import { portfolioData, portfolioFilters } from './data';
import './Portfolio.css';

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');
  const [filteredItems, setFilteredItems] = useState(portfolioData);
  const [animate, setAnimate] = useState(false);

  // Filter portfolio items
  useEffect(() => {
    setAnimate(true);
    
    if (activeFilter === 'all') {
      setFilteredItems(portfolioData);
    } else {
      const filtered = portfolioData.filter(
        item => item.category === activeFilter
      );
      setFilteredItems(filtered);
    }
    
    // Reset animation
    const timer = setTimeout(() => setAnimate(false), 500);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  const handleFilterClick = (filterId: PortfolioFilter) => {
    setActiveFilter(filterId);
  };

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">My Portfolio</h2>
          <p className="section-subtitle">
            Showcasing my data science and visualization projects
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="portfolio-filters">
          <div className="filters-container">
            {portfolioFilters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => handleFilterClick(filter.id as PortfolioFilter)}
                data-filter={filter.id}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className={`portfolio-grid ${animate ? 'animating' : ''}`}>
          {filteredItems.map((item) => (
            <PortfolioItem key={item.id} item={item} />
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <i className="bi bi-folder"></i>
            </div>
            <h3 className="empty-title">No Projects Found</h3>
            <p className="empty-text">
              No projects match the selected filter. Try a different category.
            </p>
            <button 
              className="reset-filter-btn"
              onClick={() => setActiveFilter('all')}
            >
              Show All Projects
            </button>
          </div>
        )}

        {/* View More Button */}
        {filteredItems.length > 0 && (
          <div className="portfolio-cta">
            <button className="view-more-btn">
              View More Projects
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;