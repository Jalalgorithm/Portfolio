import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from './BlogCard';
import { BlogPost, Category } from '../../../src/types/types';
import { blogApi } from '../../api/blogApi';
import './Blog.css';

const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [visiblePosts, setVisiblePosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  
  const postsPerPage = 6;

  // Fetch initial data
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setInitialLoading(true);
        setError(null);
        
        // Fetch posts
        const postsResponse = await blogApi.getPosts(1, 20); // Initial load
        setPosts(postsResponse.results);
        setFilteredPosts(postsResponse.results);
        setHasNextPage(!!postsResponse.next);
        
        // Fetch categories
        try {
          const categoriesData = await blogApi.getCategories();
          setCategories(categoriesData.results);
        } catch (err) {
          console.warn('Failed to fetch categories:', err);
          // Use categories from posts if API fails
          const uniqueCategories = new Map<string, Category>();
          postsResponse.results.forEach(post => {
            if (typeof post.category !== 'string' && post.category.id) {
              uniqueCategories.set(post.category.id, post.category);
            }
          });
          setCategories(Array.from(uniqueCategories.values()));
        }
        
      } catch (err) {
        setError('Failed to load blog posts. Please try again later.');
        console.error('Error fetching blog data:', err);
      } finally {
        setInitialLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  // Filter posts by category
  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter(post => {
        if (typeof post.category === 'string') {
          return post.category === activeCategory;
        }
        return post.category.id === activeCategory;
      });
      setFilteredPosts(filtered);
    }
    setPage(1); // Reset to first page when category changes
  }, [activeCategory, posts]);

  // Update visible posts
  useEffect(() => {
    setVisiblePosts(filteredPosts.slice(0, page * postsPerPage));
  }, [filteredPosts, page]);

  const handleLoadMore = async () => {
    if (hasNextPage && activeCategory === 'All') {
      setLoading(true);
      try {
        const nextPage = page + 1;
        const response = await blogApi.getPosts(nextPage, postsPerPage);
        setPosts(prev => [...prev, ...response.results]);
        setHasNextPage(!!response.next);
        setPage(nextPage);
      } catch (err) {
        setError('Failed to load more posts. Please try again.');
        console.error('Error loading more posts:', err);
      } finally {
        setLoading(false);
      }
    } else {
      // For filtered categories, just show more from already loaded posts
      setPage(prev => prev + 1);
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const getCategoryName = (category: Category | string): string => {
    if (typeof category === 'string') {
      // Find category name by ID
      const cat = categories.find(c => c.id === category);
      return cat?.name || category;
    }
    return category.name;
  };

  const hasMorePosts = visiblePosts.length < filteredPosts.length || hasNextPage;

  // Transform API data for BlogCard component
  const transformPostForCard = (post: BlogPost) => ({
    ...post,
    image: post.featured_image_url,
    date: post.published_at || post.created_at,
    readTime: `${Math.ceil(post.content.length / 1000)} min read`, // Approximate read time
    category: getCategoryName(post.category),
    author: typeof post.author === 'string' ? post.author : 
            `${post.author.first_name} ${post.author.last_name}`.trim() || post.author.email,
  });


  // Add this inside your Blog component, before the return statement:

// Center categories based on count
const getCategoryFilterStyle = () => {
  const categoryCount = categories.length + 1; // +1 for "All" button
  
  if (categoryCount <= 2) {
    return {
      justifyContent: 'center',
      flexWrap: 'nowrap' as const
    };
  } else if (categoryCount >= 5) {
    return {
      justifyContent: 'center',
      flexWrap: 'wrap' as const
    };
  } else {
    return {
      justifyContent: 'center',
      flexWrap: 'nowrap' as const
    };
  }
};

  if (initialLoading) {
    return (
      <section id="journal" className="blog section">
        <div className="container">
          <div className="blog-loading">
            <div className="loading-spinner"></div>
            <p>Loading articles...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="journal" className="blog section">
        <div className="container">
          <div className="no-posts">
            <i className="bi bi-exclamation-triangle"></i>
            <h3>Error Loading Articles</h3>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="load-more-btn"
              style={{ marginTop: '1rem' }}
            >
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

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
        {/* Category Filter - Updated */}
      {categories.length > 0 && (
        <div className="blog-filters">
          <div 
            className="filters-scroll"
            style={getCategoryFilterStyle()}
          >
            <button
              key="All"
              className={`category-btn ${activeCategory === 'All' ? 'active' : ''}`}
              onClick={() => handleCategoryClick('All')}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      )}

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
              <BlogCard key={post.id} post={transformPostForCard(post)} />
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
      {hasMorePosts && !loading && visiblePosts.length > 0 && (
        <div className="blog-cta">
          <button 
            onClick={handleLoadMore}
            className="load-more-btn"
          >
            Load More Articles
            <i className="bi bi-arrow-down"></i>
          </button>
        </div>
      )}

      {/* View All Link - Updated to be small and right-aligned */}
      <div className="view-all-link-wrapper">
        <Link to="/blog" className="view-all-link-small">
          View All Articles
          <i className="bi bi-arrow-right"></i>
        </Link>
      </div>
      </div>
    </section>
  );
};

export default Blog;