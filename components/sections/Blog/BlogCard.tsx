import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../../../src/types/types';
import './Blog.css';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const handleLoad = () => {
      setImageLoaded(true);
      setImageError(false);
    };

    const handleError = () => {
      setImageError(true);
      setImageLoaded(true);
    };

    img.addEventListener('load', handleLoad);
    img.addEventListener('error', handleError);

    if (img.complete) {
      if (img.naturalHeight === 0) {
        handleError();
      } else {
        handleLoad();
      }
    }

    return () => {
      img.removeEventListener('load', handleLoad);
      img.removeEventListener('error', handleError);
    };
  }, []);

  const getFallbackImage = () => {
    const colors = ['4CAF50', '2196F3', '9C27B0', 'FF9800', 'E91E63'];
    const color = colors[post.id.charCodeAt(0) % colors.length];
    return `https://via.placeholder.com/400x250/${color}/FFFFFF?text=${encodeURIComponent(post.title.substring(0, 30))}`;
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (e) {
      return 'Recent';
    }
  };

  // Use transformed data
  const imageUrl = post.image || post.featured_image_url || '';
  const date = post.date || post.published_at || post.created_at;
  const readTime = post.readTime || post.read_time || '5 min read';
  const category = typeof post.category === 'string' ? post.category : post.category.name;

  return (
    <article className="blog-card compact">
      {/* Image Container */}
      <div className="blog-image-container">
        <Link to={`/blog/${post.slug}`} className="blog-image-link">
          {!imageError ? (
            <>
              <img
                ref={imgRef}
                src={imageUrl}
                alt={post.featured_image_alt || post.title}
                className={`blog-image ${imageLoaded ? 'loaded' : 'loading'}`}
                loading="lazy"
              />
              {!imageLoaded && (
                <div className="blog-image-loading">
                  <div className="loading-spinner"></div>
                </div>
              )}
            </>
          ) : (
            <img
              src={getFallbackImage()}
              alt={`Placeholder for ${post.title}`}
              className="blog-image loaded broken-image"
              loading="lazy"
            />
          )}
          
          {/* Category Badge */}
          <span className="blog-category">{category}</span>
        </Link>
      </div>

      {/* Content */}
      <div className="blog-content compact">
        <div className="blog-meta compact">
          <span className="blog-date">
            <i className="bi bi-calendar"></i>
            {formatDate(date)}
          </span>
          <span className="blog-read-time">
            <i className="bi bi-clock"></i>
            {readTime}
          </span>
        </div>

        <h3 className="blog-title compact">
          <Link to={`/blog/${post.id}`}>{post.title}</Link>
        </h3>

        <p className="blog-excerpt compact">{post.excerpt}</p>

        <div className="blog-footer compact">
          <Link to={`/blog/${post.id}`} className="read-more-btn compact">
            Read Article
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;