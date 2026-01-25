import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import { blogApi, BlogPost, Category } from '../../components/api/blogApi';
import './BlogPage.css';

const BlogPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  
  const [searchTerm, setSearchTerm] = useState(queryParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(queryParams.get('category') || 'All');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);
  const [totalPosts, setTotalPosts] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  
  const postsPerPage = 9;

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [categoriesResponse, featured, postsResponse] = await Promise.all([
          blogApi.getCategories(),
          blogApi.getFeaturedPosts(),
          searchTerm 
            ? blogApi.searchPosts(searchTerm)
            : blogApi.getPosts(currentPage, postsPerPage, selectedCategory !== 'All' ? selectedCategory : undefined)
        ]);
        
        setCategories(categoriesResponse.results);
        setFeaturedPosts(featured);
        setPosts(postsResponse.results);
        setTotalPosts(postsResponse.count);
      } catch (error) {
        console.error('Error fetching blog data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentPage, selectedCategory, searchTerm]);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (selectedCategory !== 'All') params.set('category', selectedCategory);
    if (currentPage > 1) params.set('page', currentPage.toString());
    
    navigate({ search: params.toString() }, { replace: true });
  }, [searchTerm, selectedCategory, currentPage, navigate]);

  // Handle search with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm.trim()) {
        setSearchLoading(true);
        blogApi.searchPosts(searchTerm).then(response => {
          setPosts(response.results);
          setTotalPosts(response.count);
          setSearchLoading(false);
        }).catch(() => setSearchLoading(false));
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min`;
  };

  const getCategoryName = (category: Category | string): string => {
    if (typeof category === 'string') {
      const cat = categories.find(c => c.id === category);
      return cat?.name || 'Uncategorized';
    }
    return category.name;
  };

  const getAuthorName = (author: any) => {
    if (typeof author === 'string') return author;
    return `${author.first_name} ${author.last_name}`.trim() || author.email;
  };

  const totalPages = Math.ceil(totalPosts / postsPerPage);

const getPaginationRange = () => {
  const delta = 2;
  const range: number[] = [];
  const rangeWithDots: (number | string)[] = [];
  let l: number | undefined;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
      range.push(i);
    }
  }

  range.forEach((i) => {
    if (l) {
      if (i - l === 2) {
        rangeWithDots.push(l + 1);
      } else if (i - l !== 1) {
        rangeWithDots.push('...');
      }
    }
    rangeWithDots.push(i);
    l = i;
  });

  return rangeWithDots;
};

  if (loading) {
    return (
      <Layout>
        <div className="modern-blog-page">
          <div className="loading-state">
            <div className="loading-orb">
              <div className="orb-core"></div>
              <div className="orb-ring"></div>
              <div className="orb-ring-2"></div>
            </div>
            <p className="loading-text">Loading amazing content...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="modern-blog-page">
        {/* Hero Section */}
        <section className="blog-hero-modern">
          <div className="hero-background">
            <div className="hero-glow"></div>
            <div className="hero-grid"></div>
          </div>
          
          <div className="container">
            <div className="hero-content-wrapper">
              <div className="hero-badge">
                <i className="bi bi-newspaper"></i>
                <span>Blog & Insights</span>
              </div>
              
              <h1 className="hero-title">
                Explore Our <span className="title-highlight">Latest Articles</span>
              </h1>
              
              <p className="hero-description">
                Dive into data science, machine learning, visualization techniques, and technology trends
              </p>

              {/* Hero Search */}
              <div className="hero-search-wrapper">
                <div className="hero-search-box">
                  <i className="bi bi-search search-icon-hero"></i>
                  <input
                    type="text"
                    placeholder="Search articles by title, topic, or keyword..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="hero-search-input"
                  />
                  {searchLoading && (
                    <div className="search-spinner">
                      <i className="bi bi-arrow-repeat"></i>
                    </div>
                  )}
                  {searchTerm && !searchLoading && (
                    <button
                      className="clear-search-hero"
                      onClick={() => setSearchTerm('')}
                      aria-label="Clear search"
                    >
                      <i className="bi bi-x-lg"></i>
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="hero-stats-grid">
                <div className="stat-card-modern">
                  <div className="stat-icon-wrapper">
                    <i className="bi bi-file-text"></i>
                  </div>
                  <div className="stat-content">
                    <span className="stat-number">{totalPosts}</span>
                    <span className="stat-label">Articles</span>
                  </div>
                </div>
                
                <div className="stat-card-modern">
                  <div className="stat-icon-wrapper">
                    <i className="bi bi-folder"></i>
                  </div>
                  <div className="stat-content">
                    <span className="stat-number">{categories.length}</span>
                    <span className="stat-label">Categories</span>
                  </div>
                </div>
                
                <div className="stat-card-modern">
                  <div className="stat-icon-wrapper">
                    <i className="bi bi-eye"></i>
                  </div>
                  <div className="stat-content">
                    <span className="stat-number">
                      {posts.reduce((sum, post) => sum + (post.view_count || 0), 0).toLocaleString()}
                    </span>
                    <span className="stat-label">Total Views</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="blog-content-modern">
          <div className="container">
            {/* Filters Bar */}
            <div className="filters-bar">
              <div className="filters-left">
                <div className="category-pills">
                  <button
                    className={`category-pill ${selectedCategory === 'All' ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('All')}
                  >
                    <span>All</span>
                    <span className="pill-count">{totalPosts}</span>
                  </button>
                  {categories.slice(0, 5).map((category) => (
                    <button
                      key={category.id}
                      className={`category-pill ${selectedCategory === category.id ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <span>{category.name}</span>
                      <span className="pill-count">{category.total_posts || 0}</span>
                    </button>
                  ))}
                  {categories.length > 5 && (
                    <button className="category-pill more-pill">
                      <i className="bi bi-three-dots"></i>
                    </button>
                  )}
                </div>
              </div>

              <div className="filters-right">
                <div className="view-toggle">
                  <button
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                  >
                    <i className="bi bi-grid-3x3-gap"></i>
                  </button>
                  <button
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                  >
                    <i className="bi bi-list-ul"></i>
                  </button>
                </div>

                <div className="results-count">
                  <i className="bi bi-funnel"></i>
                  <span>{posts.length} {posts.length === 1 ? 'Article' : 'Articles'}</span>
                </div>
              </div>
            </div>

            {/* Featured Posts Carousel */}
            {featuredPosts.length > 0 && selectedCategory === 'All' && !searchTerm && (
              <div className="featured-section">
                <div className="section-header-inline">
                  <h2 className="section-title-modern">
                    <i className="bi bi-star-fill"></i>
                    Featured Posts
                  </h2>
                </div>

                <div className="featured-carousel">
                  {featuredPosts.slice(0, 3).map((post, index) => (
                    <Link 
                      key={post.id} 
                      to={`/blog/${post.id}`} 
                      className="featured-card"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="featured-card-image">
                        <img 
                          src={post.featured_image_url} 
                          alt={post.title}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `https://via.placeholder.com/600x400/18d26e/FFFFFF?text=${encodeURIComponent(post.title.substring(0, 15))}`;
                          }}
                        />
                        <div className="featured-overlay">
                          <span className="featured-badge">
                            <i className="bi bi-star-fill"></i>
                            Featured
                          </span>
                        </div>
                      </div>
                      
                      <div className="featured-card-content">
                        <div className="featured-meta">
                          <span className="featured-category">{getCategoryName(post.category)}</span>
                          <span className="featured-divider">•</span>
                          <span className="featured-read-time">
                            <i className="bi bi-clock"></i>
                            {calculateReadTime(post.content)}
                          </span>
                        </div>
                        
                        <h3 className="featured-card-title">{post.title}</h3>
                        <p className="featured-card-excerpt">{post.excerpt}</p>
                        
                        <div className="featured-card-footer">
                          <div className="featured-author">
                            <div className="author-avatar-small">
                              <i className="bi bi-person"></i>
                            </div>
                            <span>{getAuthorName(post.author)}</span>
                          </div>
                          <span className="read-more-arrow">
                            <i className="bi bi-arrow-right"></i>
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Posts Grid/List */}
            {posts.length > 0 ? (
              <>
                <div className={`posts-${viewMode}`}>
                  {posts.map((post, index) => (
                    <article 
                      key={post.id} 
                      className={`post-card-modern ${viewMode}`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <Link to={`/blog/${post.id}`} className="post-image-wrapper">
                        <div className="post-image-modern">
                          <img 
                            src={post.featured_image_url} 
                            alt={post.title}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://via.placeholder.com/500x300/18d26e/FFFFFF?text=${encodeURIComponent(post.title.substring(0, 15))}`;
                            }}
                          />
                          <div className="image-overlay-modern">
                            <span className="view-post-text">
                              Read Article
                              <i className="bi bi-arrow-right-short"></i>
                            </span>
                          </div>
                        </div>
                        <span className="post-category-badge">{getCategoryName(post.category)}</span>
                      </Link>

                      <div className="post-body-modern">
                        <div className="post-meta-modern">
                          <span className="meta-item">
                            <i className="bi bi-calendar3"></i>
                            {formatDate(post.published_at || post.created_at)}
                          </span>
                          <span className="meta-divider">•</span>
                          <span className="meta-item">
                            <i className="bi bi-clock"></i>
                            {calculateReadTime(post.content)} read
                          </span>
                          <span className="meta-divider">•</span>
                          <span className="meta-item">
                            <i className="bi bi-eye"></i>
                            {post.view_count || 0}
                          </span>
                        </div>

                        <h2 className="post-title-modern">
                          <Link to={`/blog/${post.id}`}>{post.title}</Link>
                        </h2>

                        <p className="post-excerpt-modern">{post.excerpt}</p>

                        <div className="post-footer-modern">
                          <div className="post-author-modern">
                            <div className="author-avatar-modern">
                              <i className="bi bi-person-circle"></i>
                            </div>
                            <span className="author-name-modern">{getAuthorName(post.author)}</span>
                          </div>

                          <Link to={`/blog/${post.id}`} className="read-more-btn-modern">
                            Read More
                            <i className="bi bi-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Modern Pagination */}
                {totalPages > 1 && (
                  <div className="pagination-modern">
                    <button
                      className="pagination-btn-modern"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                    >
                      <i className="bi bi-chevron-left"></i>
                      <span>Previous</span>
                    </button>

                    <div className="page-numbers-modern">
                      {getPaginationRange().map((page, index) => (
                        page === '...' ? (
                          <span key={`dots-${index}`} className="page-dots">...</span>
                        ) : (
                          <button
                            key={page}
                            className={`page-number-modern ${currentPage === page ? 'active' : ''}`}
                            onClick={() => {
                              setCurrentPage(page as number);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                          >
                            {page}
                          </button>
                        )
                      ))}
                    </div>

                    <button
                      className="pagination-btn-modern"
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                    >
                      <span>Next</span>
                      <i className="bi bi-chevron-right"></i>
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Empty State */
              <div className="empty-state-modern">
                <div className="empty-icon-wrapper">
                  <i className="bi bi-inbox"></i>
                </div>
                <h3 className="empty-title">No Articles Found</h3>
                <p className="empty-description">
                  {searchTerm 
                    ? `No results found for "${searchTerm}". Try different keywords.`
                    : 'No articles available in this category yet.'}
                </p>
                <div className="empty-actions">
                  {searchTerm && (
                    <button
                      className="btn-modern-primary"
                      onClick={() => setSearchTerm('')}
                    >
                      <i className="bi bi-x-circle"></i>
                      Clear Search
                    </button>
                  )}
                  <button
                    className="btn-modern-secondary"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                    }}
                  >
                    <i className="bi bi-arrow-clockwise"></i>
                    View All Articles
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default BlogPage;