import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import { blogPosts , blogCategories } from '../../components/sections/Blog/data';
import { BlogPost } from '../../components/sections/Blog/types';
import './BlogPage.css';

const BlogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');
  const postsPerPage = 6;

  // Filter and sort posts
  const filteredPosts = useMemo(() => {
    let filtered = [...blogPosts];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.category.toLowerCase().includes(term)
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Sort
    filtered.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, sortBy]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getReadingTimeColor = (readTime: string) => {
    const minutes = parseInt(readTime);
    if (minutes <= 3) return '#10b981'; // Green
    if (minutes <= 7) return '#f59e0b'; // Orange
    return '#ef4444'; // Red
  };

  return (
    <Layout>
      <main className="blog-page">
        {/* Hero Header */}
        <section className="blog-hero">
          <div className="container">
            <div className="blog-hero-content">
              <h1 className="blog-hero-title">Blog & Articles</h1>
              <p className="blog-hero-subtitle">
                Insights, tutorials, and thoughts on data science, visualization, and technology
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="blog-main">
          <div className="container">
            <div className="blog-layout">
              {/* Sidebar */}
              <aside className="blog-sidebar">
                {/* Search */}
                <div className="sidebar-section">
                  <h3 className="sidebar-title">Search Articles</h3>
                  <div className="search-box">
                    <i className="bi bi-search search-icon"></i>
                    <input
                      type="text"
                      placeholder="Search articles..."
                      value={searchTerm}
                      onChange={handleSearch}
                      className="search-input"
                    />
                    {searchTerm && (
                      <button
                        className="clear-search"
                        onClick={() => setSearchTerm('')}
                        aria-label="Clear search"
                      >
                        <i className="bi bi-x"></i>
                      </button>
                    )}
                  </div>
                </div>

                {/* Categories */}
                <div className="sidebar-section">
                  <h3 className="sidebar-title">Categories</h3>
                  <div className="category-list">
                    {blogCategories.map((category) => (
                      <button
                        key={category}
                        className={`category-item ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => handleCategoryChange(category)}
                      >
                        <span className="category-name">{category}</span>
                        <span className="category-count">
                          {category === 'All' 
                            ? blogPosts.length 
                            : blogPosts.filter(p => p.category === category).length}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort */}
                <div className="sidebar-section">
                  <h3 className="sidebar-title">Sort By</h3>
                  <div className="sort-options">
                    <button
                      className={`sort-option ${sortBy === 'newest' ? 'active' : ''}`}
                      onClick={() => setSortBy('newest')}
                    >
                      <i className="bi bi-sort-down"></i>
                      Newest First
                    </button>
                    <button
                      className={`sort-option ${sortBy === 'oldest' ? 'active' : ''}`}
                      onClick={() => setSortBy('oldest')}
                    >
                      <i className="bi bi-sort-up"></i>
                      Oldest First
                    </button>
                  </div>
                </div>

                {/* Featured Posts */}
                <div className="sidebar-section">
                  <h3 className="sidebar-title">Featured Posts</h3>
                  <div className="featured-posts">
                    {blogPosts.slice(0, 3).map((post) => (
                      <Link key={post.id} to={`/blog/${post.slug}`} className="featured-post">
                        <div className="featured-image">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://via.placeholder.com/100x70/4CAF50/FFFFFF?text=${encodeURIComponent(post.title.substring(0, 10))}`;
                            }}
                          />
                        </div>
                        <div className="featured-content">
                          <h4 className="featured-title">{post.title}</h4>
                          <span className="featured-date">{formatDate(post.date)}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Main Content */}
              <div className="blog-content-area">
                {/* Results Summary */}
                <div className="results-summary">
                  <p>
                    Showing {currentPosts.length} of {filteredPosts.length} articles
                    {searchTerm && ` for "${searchTerm}"`}
                    {selectedCategory !== 'All' && ` in ${selectedCategory}`}
                  </p>
                </div>

                {/* Posts Grid */}
                {currentPosts.length > 0 ? (
                  <>
                    <div className="blog-posts-grid">
                      {currentPosts.map((post) => (
                        <article key={post.id} className="blog-post-card compact">
                          <Link to={`/blog/${post.slug}`} className="post-image-link">
                            <div className="post-image">
                              <img 
                                src={post.image} 
                                alt={post.title}
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = `https://via.placeholder.com/400x250/4CAF50/FFFFFF?text=${encodeURIComponent(post.title.substring(0, 20))}`;
                                }}
                              />
                              <span className="post-category">{post.category}</span>
                            </div>
                          </Link>

                          <div className="post-content compact">
                            <div className="post-meta">
                              <span className="post-date">
                                <i className="bi bi-calendar"></i>
                                {formatDate(post.date)}
                              </span>
                              <span 
                                className="post-read-time"
                                style={{ color: getReadingTimeColor(post.readTime) }}
                              >
                                <i className="bi bi-clock"></i>
                                {post.readTime}
                              </span>
                            </div>

                            <h2 className="post-title">
                              <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                            </h2>

                            <p className="post-excerpt">{post.excerpt}</p>

                            <div className="post-footer">
                              <div className="post-author">
                                <div className="author-avatar">
                                  <i className="bi bi-person-circle"></i>
                                </div>
                                <div className="author-info">
                                  <span className="author-name">{post.author}</span>
                                </div>
                              </div>
                              <Link to={`/blog/${post.slug}`} className="read-more-link">
                                Read Full Article
                                <i className="bi bi-arrow-right"></i>
                              </Link>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="blog-pagination">
                        <button
                          className="pagination-btn"
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                        >
                          <i className="bi bi-chevron-left"></i>
                          Previous
                        </button>

                        <div className="page-numbers">
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                              key={page}
                              className={`page-number ${currentPage === page ? 'active' : ''}`}
                              onClick={() => handlePageChange(page)}
                            >
                              {page}
                            </button>
                          ))}
                        </div>

                        <button
                          className="pagination-btn"
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                        >
                          Next
                          <i className="bi bi-chevron-right"></i>
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  /* No Results */
                  <div className="no-results">
                    <i className="bi bi-search"></i>
                    <h3>No articles found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                    <button
                      className="reset-filters-btn"
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedCategory('All');
                      }}
                    >
                      Reset All Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default BlogPage;