// Portfolio.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PortfolioItem from './PortfolioItem';
import { PortfolioFilter, PortfolioFilterItem, Project } from '../../../src/types/types';
import { fetchProjects } from '../../api/portfolio';
import './Portfolio.css';

const portfolioFilters: PortfolioFilterItem[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Development' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'data-science', label: 'Data Science' },
  { id: 'machine-learning', label: 'Machine Learning' },
];

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [animate, setAnimate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Fetch projects from API
  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        const data = await fetchProjects();
        setProjects(data.results);
        setFilteredProjects(data.results);
      } catch (err) {
        setError('Failed to load projects. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  // Filter projects
  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredProjects(projects);
    } else {
      const filtered = projects.filter(
        project => project.project_type === activeFilter
      );
      setFilteredProjects(filtered);
    }
    
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 500);
    return () => clearTimeout(timer);
  }, [activeFilter, projects]);

  const handleFilterClick = (filterId: PortfolioFilter) => {
    setActiveFilter(filterId);
  };

  const handleViewProjectDetails = (projectId: string) => {
    navigate(`/portfolio/${projectId}`);
  };

  if (loading) {
    return (
      <section id="portfolio" className="portfolio section">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="portfolio" className="portfolio section">
        <div className="container">
          <div className="error-state">
            <div className="error-icon">
              <i className="bi bi-exclamation-triangle"></i>
            </div>
            <h3 className="error-title">Error Loading Projects</h3>
            <p className="error-text">{error}</p>
            <button 
              className="retry-btn"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="portfolio section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">My Portfolio</h2>
          <p className="section-subtitle">
            Showcasing my professional projects and work
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="portfolio-filters">
          <div className="filters-container">
            {portfolioFilters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => handleFilterClick(filter.id)}
                data-filter={filter.id}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className={`portfolio-grid ${animate ? 'animating' : ''}`}>
          {filteredProjects.map((project) => (
            <PortfolioItem 
              key={project.id} 
              item={project}
              onViewDetails={() => handleViewProjectDetails(project.id)}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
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
      </div>
    </section>
  );
};

export default Portfolio;