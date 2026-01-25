import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import { blogApi, BlogPost } from '../../components/api/blogApi';
import './BlogPostPage.css';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (!slug) {
          navigate('/blog');
          return;
        }

        // Fetch the post
        const postData = await blogApi.getPost(slug);
        setPost(postData);

        // Fetch related posts
        const categoryId = typeof postData.category === 'string' 
          ? postData.category 
          : postData.category.id;
        
        const allPosts = await blogApi.getPosts(1, 50);
        const related = allPosts.results
          .filter(p => p.id !== postData.id && 
            (typeof p.category === 'string' ? p.category === categoryId : p.category.id === categoryId))
          .slice(0, 3);
        setRelatedPosts(related);
        
      } catch (err) {
        setError('Failed to load the article. Please try again.');
        console.error('Error fetching post:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug, navigate]);

  if (loading) {
    return (
      <Layout>
        <div className="loading-post">
          <div className="loading-spinner"></div>
          <p>Loading article...</p>
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="post-error">
          <i className="bi bi-exclamation-triangle"></i>
          <h3>{error || 'Article not found'}</h3>
          <p>The article you're looking for doesn't exist or has been removed.</p>
          <Link to="/blog" className="back-to-blog-btn">
            <i className="bi bi-arrow-left"></i>
            Back to Blog
          </Link>
        </div>
      </Layout>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min read`;
  };

  const getCategoryName = () => {
    if (typeof post.category === 'string') {
      return 'Uncategorized';
    }
    return post.category.name;
  };

  const getAuthorName = () => {
    if (typeof post.author === 'string') {
      return post.author.split('@')[0];
    }
    return `${post.author.first_name} ${post.author.last_name}`.trim() || post.author.email;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    // Show toast notification
    alert('Link copied to clipboard!');
  };

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post.title);
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    };

    if (shareUrls[platform as keyof typeof shareUrls]) {
      window.open(shareUrls[platform as keyof typeof shareUrls], '_blank', 'width=600,height=400');
    }
  };

  return (
    <Layout>
      <main className="blog-post-page">
        {/* Article Hero */}
        <article className="blog-post-article">
          <div className="post-hero">
            <div className="container">
              {/* Breadcrumb */}
              <nav className="breadcrumb">
                <Link to="/">Home</Link>
                <i className="bi bi-chevron-right"></i>
                <Link to="/blog">Blog</Link>
                <i className="bi bi-chevron-right"></i>
                <span>{getCategoryName()}</span>
              </nav>

              {/* Hero Content */}
              <div className="post-hero-content">
                <div className="post-header">
                  <span className="post-category-badge">{getCategoryName()}</span>
                  <h1 className="post-title">{post.title}</h1>
                  <p className="post-excerpt">{post.excerpt}</p>
                </div>

                <div className="post-meta-details">
                  <div className="author-info">
                    <div className="author-avatar-large">
                      <i className="bi bi-person-circle"></i>
                    </div>
                    <div className="author-details">
                      <span className="author-name">{getAuthorName()}</span>
                      <span className="author-bio">Data Scientist & Analyst</span>
                    </div>
                  </div>

                  <div className="meta-stats">
                    <div className="meta-stat">
                      <i className="bi bi-calendar"></i>
                      <span>{formatDate(post.published_at)}</span>
                    </div>
                    <div className="meta-stat">
                      <i className="bi bi-clock"></i>
                      <span>{calculateReadTime(post.content)}</span>
                    </div>
                    <div className="meta-stat">
                      <i className="bi bi-eye"></i>
                      <span>{post.view_count?.toLocaleString()} views</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="post-featured-image">
            <div className="container">
              <img 
                src={post.featured_image_url} 
                alt={post.featured_image_alt || post.title}
                className="featured-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/1200x600/4CAF50/FFFFFF?text=${encodeURIComponent(post.title)}`;
                }}
              />
            </div>
          </div>

          {/* Article Content */}
          <div className="post-content">
            <div className="container">
              <div className="content-wrapper">
                {/* Main Content */}
                <div className="article-content">
                  {/* Render content with proper formatting */}
                  <div className="content-paragraphs">
                    {post.content.split('\n\n').map((paragraph, index) => (
                      paragraph.trim() && (
                        <p key={index} className="content-paragraph">
                          {paragraph}
                        </p>
                      )
                    ))}
                  </div>

                  {/* Tags */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="post-tags">
                      <h4>Tags</h4>
                      <div className="tags-list">
                        {post.tags.map((tag, index) => (
                          <span key={index} className="tag">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Share Section */}
                  <div className="share-section">
                    <h4>Share this article</h4>
                    <div className="share-buttons">
                      <button 
                        className="share-btn twitter"
                        onClick={() => handleShare('twitter')}
                      >
                        <i className="bi bi-twitter"></i>
                        Twitter
                      </button>
                      <button 
                        className="share-btn linkedin"
                        onClick={() => handleShare('linkedin')}
                      >
                        <i className="bi bi-linkedin"></i>
                        LinkedIn
                      </button>
                      <button 
                        className="share-btn facebook"
                        onClick={() => handleShare('facebook')}
                      >
                        <i className="bi bi-facebook"></i>
                        Facebook
                      </button>
                      <button 
                        className="share-btn copy-link"
                        onClick={handleCopyLink}
                      >
                        <i className="bi bi-link-45deg"></i>
                        Copy Link
                      </button>
                    </div>
                  </div>
                </div>

                {/* Table of Contents */}
                <aside className="table-of-contents">
                  <h3>Table of Contents</h3>
                  <nav className="toc-nav">
                    <a href="#introduction" className="toc-link">Introduction</a>
                    <a href="#content" className="toc-link">Main Content</a>
                    <a href="#conclusion" className="toc-link">Conclusion</a>
                  </nav>

                  {/* Newsletter Signup */}
                  <div className="newsletter-signup">
                    <h4>Stay Updated</h4>
                    <p>Get the latest articles on data science delivered to your inbox.</p>
                    <form className="newsletter-form">
                      <input
                        type="email"
                        placeholder="Your email address"
                        className="newsletter-input"
                      />
                      <button type="submit" className="newsletter-btn">
                        Subscribe
                      </button>
                    </form>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="related-posts">
            <div className="container">
              <div className="related-header">
                <h2>Related Articles</h2>
                <Link to="/blog" className="view-all-link">
                  View All Articles
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </div>

              <div className="related-grid">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`} className="related-card">
                    <div className="related-image">
                      <img 
                        src={relatedPost.featured_image_url} 
                        alt={relatedPost.title}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://via.placeholder.com/400x250/2196F3/FFFFFF?text=${encodeURIComponent(relatedPost.title.substring(0, 20))}`;
                        }}
                      />
                    </div>
                    <div className="related-content">
                      <span className="related-category">
                        {typeof relatedPost.category === 'string' ? 'Uncategorized' : relatedPost.category.name}
                      </span>
                      <h3 className="related-title">{relatedPost.title}</h3>
                      <p className="related-excerpt">{relatedPost.excerpt}</p>
                      <div className="related-meta">
                        <span className="related-date">{formatDate(relatedPost.published_at)}</span>
                        <span className="related-read-time">{calculateReadTime(relatedPost.content)}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Comments Section - Optional, can be removed if not needed */}
        {post.allow_comments && (
          <section className="comments-section">
            <div className="container">
              <h2 className="comments-title">Comments</h2>
              
              <div className="comments-list">
                {/* Comment form */}
                <div className="comment-form">
                  <h3>Leave a Comment</h3>
                  <form>
                    <div className="form-row">
                      <input type="text" placeholder="Your Name" className="form-input" />
                      <input type="email" placeholder="Your Email" className="form-input" />
                    </div>
                    <textarea 
                      placeholder="Your Comment" 
                      rows={4} 
                      className="form-textarea"
                    ></textarea>
                    <button type="submit" className="submit-comment-btn">
                      Post Comment
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </Layout>
  );
};

export default BlogPostPage;