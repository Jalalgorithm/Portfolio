// ProjectDetail.tsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProjectById } from '../../components/api/portfolio';
import { Project, GalleryImage } from '../../src/types/types';
import './ProjectDetail.css';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'gallery' | 'tech'>('overview');
  const [imageLoading, setImageLoading] = useState(true);

  useEffect(() => {
    const loadProject = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await fetchProjectById(id);
        setProject(data);
        if (data.all_images && data.all_images.length > 0) {
          setSelectedImage(data.all_images[0].image_url);
        }
      } catch (err) {
        setError('Failed to load project details. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  if (loading) {
    return (
      <div className="project-detail-container">
        <div className="loading-screen">
          <div className="loading-orb">
            <div className="orb-inner"></div>
            <div className="orb-ring"></div>
          </div>
          <p className="loading-text">Loading project details...</p>
          <div className="loading-progress">
            <div className="progress-bar"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="project-detail-container">
        <div className="error-screen">
          <div className="error-illustration">
            <div className="error-orb">
              <i className="bi bi-exclamation-diamond"></i>
            </div>
            <div className="error-shockwave"></div>
          </div>
          <h2 className="error-title">Project Not Found</h2>
          <p className="error-message">{error || 'The project you are looking for does not exist.'}</p>
          <div className="error-actions">
            <button onClick={handleBack} className="back-action-btn">
              <i className="bi bi-arrow-left"></i> Back to Portfolio
            </button>
            <button onClick={() => window.location.reload()} className="retry-action-btn">
              <i className="bi bi-arrow-clockwise"></i> Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const allImages = project.all_images || [];

  return (
    <div className="project-detail-container">
      {/* Animated Background */}
      <div className="bg-grid"></div>
      <div className="bg-glow"></div>
      
      {/* Header with Glass Effect */}
      <header className="project-header-glass">
        <div className="header-content">
          <button onClick={handleBack} className="back-btn-glass">
            <i className="bi bi-chevron-left"></i>
            <span>Back</span>
          </button>
          
          <div className="header-title">
            <h1 className="project-title-glow">{project.title}</h1>
            <div className="title-underline">
              <div className="underline-line"></div>
              <div className="underline-dot"></div>
            </div>
          </div>
        </div>
      </header>

      <main className="project-main-content">
        {/* Hero Section */}
        <section className="project-hero">
          <div className="hero-image-wrapper">
            <div className={`image-container ${imageLoading ? 'loading' : 'loaded'}`}>
              {imageLoading && (
                <div className="image-skeleton">
                  <div className="skeleton-shimmer"></div>
                </div>
              )}
              <img 
                src={selectedImage || project.featured_image_url} 
                alt={project.title}
                className="hero-image"
                onLoad={handleImageLoad}
                loading="lazy"
              />
            </div>
            
            {/* Image Badges */}
            <div className="image-badges">
              <span className="badge type-badge">
                <i className="bi bi-code-slash"></i>
                {project.project_type}
              </span>
              <span className="badge date-badge">
                <i className="bi bi-calendar-check"></i>
                {formatDate(project.completion_date)}
              </span>
              {project.is_featured && (
                <span className="badge featured-badge">
                  <i className="bi bi-star-fill"></i>
                  Featured
                </span>
              )}
            </div>

            {/* Image Controls */}
            {allImages.length > 1 && (
              <div className="image-controls">
                <div className="thumbnails-scroll">
                  {allImages.map((image, index) => (
                    <button
                      key={image.id || `image-${index}`}
                      className={`thumbnail-btn ${selectedImage === image.image_url ? 'active' : ''}`}
                      onClick={() => setSelectedImage(image.image_url)}
                      aria-label={`View image ${index + 1}`}
                    >
                      <div className="thumbnail-frame">
                        <img 
                          src={image.image_url} 
                          alt={image.alt_text}
                          className="thumbnail-img"
                        />
                        {image.is_featured && (
                          <div className="thumbnail-star">
                            <i className="bi bi-star-fill"></i>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="image-counter">
                  <span className="current-slide">
                    {allImages.findIndex(img => img.image_url === selectedImage) + 1}
                  </span>
                  <span className="total-slides">/{allImages.length}</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Content Tabs */}
        <section className="content-tabs-section">
          <div className="tabs-container">
            <div className="tabs-header">
              <button 
                className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <i className="bi bi-file-text"></i>
                Overview
              </button>
              <button 
                className={`tab-btn ${activeTab === 'tech' ? 'active' : ''}`}
                onClick={() => setActiveTab('tech')}
              >
                <i className="bi bi-cpu"></i>
                Technologies
              </button>
              <button 
                className={`tab-btn ${activeTab === 'gallery' ? 'active' : ''}`}
                onClick={() => setActiveTab('gallery')}
              >
                <i className="bi bi-images"></i>
                Gallery
              </button>
              <div className="tab-indicator" style={{
                transform: `translateX(${activeTab === 'overview' ? '0' : activeTab === 'tech' ? '100%' : '200%'})`
              }}></div>
            </div>

            <div className="tabs-content">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="tab-pane fade-in">
                  <div className="overview-header">
                    <h2 className="section-title">
                      <span className="title-decorator"></span>
                      Project Overview
                    </h2>
                    <p className="section-subtitle">Complete breakdown of the project</p>
                  </div>
                  
                  <div className="overview-content">
                    <div className="description-box">
                      <h3 className="description-title">
                        <i className="bi bi-journal-text"></i>
                        Description
                      </h3>
                      <div className="description-text">
                        {project.description.split('\n').map((paragraph, index) => (
                          <p key={index} className="paragraph">
                            {paragraph}
                            {index === 0 && (
                              <span className="text-highlight"></span>
                            )}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Project Stats */}
                    <div className="project-stats-grid">
                      {project.client_name && (
                        <div className="stat-card">
                          <div className="stat-icon">
                            <i className="bi bi-building"></i>
                          </div>
                          <div className="stat-content">
                            <span className="stat-label">Client</span>
                            <span className="stat-value">{project.client_name}</span>
                          </div>
                        </div>
                      )}
                      
                      <div className="stat-card">
                        <div className="stat-icon">
                          <i className="bi bi-shield-check"></i>
                        </div>
                        <div className="stat-content">
                          <span className="stat-label">Status</span>
                          <span className={`stat-value status-${project.is_published ? 'published' : 'draft'}`}>
                            {project.is_published ? 'Published' : 'Draft'}
                          </span>
                        </div>
                      </div>

                      {project.owner && typeof project.owner !== 'string' && (
                        <div className="stat-card">
                          <div className="stat-icon">
                            <i className="bi bi-person-circle"></i>
                          </div>
                          <div className="stat-content">
                            <span className="stat-label">Owner</span>
                            <span className="stat-value">
                              {project.owner.first_name} {project.owner.last_name}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="stat-card">
                        <div className="stat-icon">
                          <i className="bi bi-stack"></i>
                        </div>
                        <div className="stat-content">
                          <span className="stat-label">Images</span>
                          <span className="stat-value">{project.total_images}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Links */}
                    {(project.project_url || project.github_url || project.client_url) && (
                      <div className="action-links">
                        <h3 className="links-title">
                          <i className="bi bi-link-45deg"></i>
                          Project Links
                        </h3>
                        <div className="links-grid">
                          {project.project_url && (
                            <a 
                              href={project.project_url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="link-card primary"
                            >
                              <div className="link-icon">
                                <i className="bi bi-globe-americas"></i>
                              </div>
                              <div className="link-content">
                                <span className="link-title">Live Demo</span>
                                <span className="link-subtitle">View live project</span>
                              </div>
                              <i className="bi bi-arrow-up-right link-arrow"></i>
                            </a>
                          )}
                          
                          {project.github_url && (
                            <a 
                              href={project.github_url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="link-card"
                            >
                              <div className="link-icon">
                                <i className="bi bi-github"></i>
                              </div>
                              <div className="link-content">
                                <span className="link-title">Source Code</span>
                                <span className="link-subtitle">View on GitHub</span>
                              </div>
                              <i className="bi bi-arrow-up-right link-arrow"></i>
                            </a>
                          )}
                          
                          {project.client_url && (
                            <a 
                              href={project.client_url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="link-card"
                            >
                              <div className="link-icon">
                                <i className="bi bi-building"></i>
                              </div>
                              <div className="link-content">
                                <span className="link-title">Client Site</span>
                                <span className="link-subtitle">Visit client website</span>
                              </div>
                              <i className="bi bi-arrow-up-right link-arrow"></i>
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Technologies Tab */}
              {activeTab === 'tech' && (
                <div className="tab-pane fade-in">
                  <div className="tech-header">
                    <h2 className="section-title">
                      <span className="title-decorator"></span>
                      Tech Stack
                    </h2>
                    <p className="section-subtitle">{project.technologies_list.length} technologies used</p>
                  </div>
                  
                  <div className="tech-cloud">
                    {project.technologies_list.map((tech, index) => (
                      <div 
                        key={index} 
                        className="tech-bubble"
                        style={{
                          animationDelay: `${index * 0.1}s`,
                          transform: `scale(${0.8 + Math.random() * 0.4})`
                        }}
                      >
                        <span className="tech-name">{tech}</span>
                        <div className="tech-glow"></div>
                      </div>
                    ))}
                  </div>

                  <div className="tech-stats">
                    <div className="tech-stat">
                      <span className="stat-number">{project.technologies_list.length}</span>
                      <span className="stat-label">Total Technologies</span>
                    </div>
                    <div className="tech-stat">
                      <span className="stat-number">
                        {Math.ceil(project.technologies_list.length / 3)}
                      </span>
                      <span className="stat-label">Categories</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Gallery Tab */}
              {activeTab === 'gallery' && project.gallery_images.length > 0 && (
                <div className="tab-pane fade-in">
                  <div className="gallery-header">
                    <h2 className="section-title">
                      <span className="title-decorator"></span>
                      Project Gallery
                    </h2>
                    <p className="section-subtitle">{project.gallery_images.length} images</p>
                  </div>
                  
                  <div className="masonry-grid">
                    {project.gallery_images.map((image, index) => (
                      <div 
                        key={image.id} 
                        className="masonry-item"
                        style={{
                          animationDelay: `${index * 0.1}s`
                        }}
                      >
                        <div className="masonry-frame">
                          <img 
                            src={image.image_url} 
                            alt={image.alt_text}
                            className="masonry-img"
                            loading="lazy"
                          />
                          <div className="masonry-overlay">
                            <button 
                              className="view-full-btn"
                              onClick={() => setSelectedImage(image.image_url)}
                            >
                              <i className="bi bi-zoom-in"></i>
                            </button>
                            {image.caption && (
                              <p className="masonry-caption">{image.caption}</p>
                            )}
                          </div>
                          <div className="masonry-badge">
                            {index + 1}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Floating Action Menu */}
        <div className="floating-actions">
          {(project.project_url || project.github_url) && (
            <div className="action-menu">
              <button className="action-main-btn">
                <i className="bi bi-share"></i>
              </button>
              <div className="action-items">
                {project.project_url && (
                  <a 
                    href={project.project_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="action-item"
                    title="Live Demo"
                  >
                    <i className="bi bi-globe"></i>
                  </a>
                )}
                {project.github_url && (
                  <a 
                    href={project.github_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="action-item"
                    title="GitHub"
                  >
                    <i className="bi bi-github"></i>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="project-footer">
        <div className="footer-content">
          <div className="project-meta-footer">
            <span className="meta-item">
              <i className="bi bi-calendar"></i>
              {formatDate(project.created_at)}
            </span>
            <span className="meta-item">
              <i className="bi bi-tags"></i>
              {project.project_type}
            </span>
            <span className="meta-item">
              <i className="bi bi-code-slash"></i>
              {project.technologies_list.length} techs
            </span>
          </div>
          
          <div className="footer-actions">
            <button onClick={handleBack} className="footer-btn outline">
              <i className="bi bi-arrow-left"></i>
              Back to Portfolio
            </button>
            <button className="footer-btn primary">
              <i className="bi bi-chat-square-text"></i>
              Contact About Project
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProjectDetail;