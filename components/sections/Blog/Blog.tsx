import React, { useState, useEffect } from 'react';
import BlogCard from './BlogCard';
import { BlogPost } from './types';
import { blogPosts, blogCategories } from './data';
import './Blog.css';

const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>(blogPosts);
  const [visiblePosts, setVisiblePosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);
  const postsPerPage = 3;

  // Filter posts by category
  useEffect(() => {
    setLoading(true);
    
    if (activeCategory === 'All') {
      setFilteredPosts(blogPosts);
    } else {
      const filtered = blogPosts.filter(post => post.category === activeCategory);
      setFilteredPosts(filtered);
    }
    
    // Show first set of posts
    setVisiblePosts(filteredPosts.slice(0, postsPerPage));
    
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [activeCategory, filteredPosts.length]);

  const handleLoadMore = () => {
    setLoading(true);
    
    const currentLength = visiblePosts.length;
    const nextPosts = filteredPosts.slice(currentLength, currentLength + postsPerPage);
    
    setTimeout(() => {
      setVisiblePosts(prev => [...prev, ...nextPosts]);
      setLoading(false);
    }, 500);
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    setVisiblePosts([]); // Reset visible posts when changing category
  };

  const hasMorePosts = visiblePosts.length < filteredPosts.length;

  return (
    <section id="journal" className="blog section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">Latest Articles</h2>
          <p className="section-subtitle">
            Insights, tutorials, and thoughts on data science, visualization, and technology
          </p>
        </div>

        {/* Category Filter */}
        <div className="blog-filters">
          <div className="filters-scroll">
            {blogCategories.map((category) => (
              <button
                key={category}
                className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        <div className={`blog-grid ${loading ? 'loading' : ''}`}>
          {visiblePosts.length === 0 && !loading ? (
            <div className="no-posts">
              <i className="bi bi-journal"></i>
              <h3>No articles found</h3>
              <p>Try selecting a different category</p>
            </div>
          ) : (
            visiblePosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))
          )}
        </div>

        {/* Loading Animation */}
        {loading && (
          <div className="blog-loading">
            <div className="loading-spinner"></div>
            <p>Loading articles...</p>
          </div>
        )}

        {/* Load More Button */}
        {hasMorePosts && !loading && (
          <div className="blog-cta">
            <button 
              className="load-more-btn"
              onClick={handleLoadMore}
              disabled={loading}
            >
              Load More Articles
              <i className="bi bi-arrow-down"></i>
            </button>
          </div>
        )}

        {/* View All Link */}
        <div className="view-all-link">
          <a href="/blog" className="view-all-btn">
            View All Articles
            <i className="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;