import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import { blogPosts } from '../../components/sections/Blog/data';
import './BlogPostPage.css';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState(blogPosts.find(p => p.slug === slug));
  const [relatedPosts, setRelatedPosts] = useState(blogPosts.filter(p => p.slug !== slug).slice(0, 3));

  useEffect(() => {
    if (!post && blogPosts.length > 0) {
      navigate('/blog');
    }
  }, [post, navigate]);

  if (!post) {
    return (
      <Layout>
        <div className="loading-post">
          <div className="loading-spinner"></div>
          <p>Loading article...</p>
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

  const getReadingTimeColor = (readTime: string) => {
    const minutes = parseInt(readTime);
    if (minutes <= 3) return '#10b981';
    if (minutes <= 7) return '#f59e0b';
    return '#ef4444';
  };

  // Simulate blog content
  const generateContent = () => {
    const paragraphs = [
      `This is a detailed article about "${post.title}". Data science and visualization have become increasingly important in today's data-driven world. As businesses collect more data than ever before, the ability to extract meaningful insights has become a critical skill.`,
      `In this article, we'll explore the key concepts and techniques related to ${post.category}. We'll discuss best practices, common pitfalls, and real-world applications that can help you implement these strategies in your own projects.`,
      `One of the most important aspects of working with data is understanding how to properly visualize it. Good visualization can make complex data understandable, while poor visualization can obscure important insights.`,
      `Whether you're a beginner just starting out or an experienced practitioner looking to refine your skills, this article has something for everyone. We'll cover both theoretical foundations and practical implementation details.`,
      `Remember that the field of data science is constantly evolving. Staying up-to-date with the latest trends and technologies is essential for anyone working in this field. Continuous learning is key to success.`,
      `In conclusion, ${post.category} represents an exciting opportunity for businesses and individuals alike. By mastering these techniques, you can unlock valuable insights from your data and make better, data-driven decisions.`
    ];

    return paragraphs.map((para, index) => (
      <p key={index} className="content-paragraph">
        {para}
      </p>
    ));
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
                <span>{post.category}</span>
              </nav>

              {/* Hero Content */}
              <div className="post-hero-content">
                <div className="post-header">
                  <span className="post-category-badge">{post.category}</span>
                  <h1 className="post-title">{post.title}</h1>
                  <p className="post-excerpt">{post.excerpt}</p>
                </div>

                <div className="post-meta-details">
                  <div className="author-info">
                    <div className="author-avatar-large">
                      <i className="bi bi-person-circle"></i>
                    </div>
                    <div className="author-details">
                      <span className="author-name">{post.author}</span>
                      <span className="author-bio">Data Scientist & Analyst</span>
                    </div>
                  </div>

                  <div className="meta-stats">
                    <div className="meta-stat">
                      <i className="bi bi-calendar"></i>
                      <span>{formatDate(post.date)}</span>
                    </div>
                    <div 
                      className="meta-stat"
                      style={{ color: getReadingTimeColor(post.readTime) }}
                    >
                      <i className="bi bi-clock"></i>
                      <span>{post.readTime}</span>
                    </div>
                    <div className="meta-stat">
                      <i className="bi bi-eye"></i>
                      <span>1.2k views</span>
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
                src={post.image} 
                alt={post.title}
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
                  {generateContent()}

                  {/* Code Block Example */}
                  <div className="code-block">
                    <div className="code-header">
                      <span className="code-language">Python</span>
                      <button className="copy-code-btn">
                        <i className="bi bi-clipboard"></i>
                        Copy
                      </button>
                    </div>
                    <pre className="code-content">
{`import pandas as pd
import matplotlib.pyplot as plt

# Load your data
data = pd.read_csv('your_data.csv')

# Create visualization
plt.figure(figsize=(10, 6))
plt.plot(data['date'], data['value'])
plt.title('Data Visualization Example')
plt.xlabel('Date')
plt.ylabel('Value')
plt.grid(True)
plt.show()`}
                    </pre>
                  </div>

                  {/* Key Takeaways */}
                  <div className="key-takeaways">
                    <h3>Key Takeaways</h3>
                    <ul>
                      <li>Understanding data visualization principles is crucial</li>
                      <li>Choose the right chart type for your data</li>
                      <li>Keep visualizations simple and clear</li>
                      <li>Always consider your audience</li>
                      <li>Test your visualizations with real users</li>
                    </ul>
                  </div>

                  {/* Share Section */}
                  <div className="share-section">
                    <h4>Share this article</h4>
                    <div className="share-buttons">
                      <button className="share-btn twitter">
                        <i className="bi bi-twitter"></i>
                        Twitter
                      </button>
                      <button className="share-btn linkedin">
                        <i className="bi bi-linkedin"></i>
                        LinkedIn
                      </button>
                      <button className="share-btn facebook">
                        <i className="bi bi-facebook"></i>
                        Facebook
                      </button>
                      <button className="share-btn copy-link">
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
                    <a href="#principles" className="toc-link">Key Principles</a>
                    <a href="#implementation" className="toc-link">Implementation</a>
                    <a href="#best-practices" className="toc-link">Best Practices</a>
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
                      src={relatedPost.image} 
                      alt={relatedPost.title}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://via.placeholder.com/400x250/2196F3/FFFFFF?text=${encodeURIComponent(relatedPost.title.substring(0, 20))}`;
                      }}
                    />
                  </div>
                  <div className="related-content">
                    <span className="related-category">{relatedPost.category}</span>
                    <h3 className="related-title">{relatedPost.title}</h3>
                    <p className="related-excerpt">{relatedPost.excerpt}</p>
                    <div className="related-meta">
                      <span className="related-date">{formatDate(relatedPost.date)}</span>
                      <span className="related-read-time">{relatedPost.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Comments Section */}
        <section className="comments-section">
          <div className="container">
            <h2 className="comments-title">Comments (3)</h2>
            
            <div className="comments-list">
              {/* Comment 1 */}
              <div className="comment">
                <div className="comment-avatar">
                  <i className="bi bi-person-circle"></i>
                </div>
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">John Doe</span>
                    <span className="comment-date">2 days ago</span>
                  </div>
                  <p className="comment-text">
                    Great article! The points about data visualization are spot on. 
                    I've been using similar techniques in my work and they've really helped.
                  </p>
                  <button className="comment-reply">Reply</button>
                </div>
              </div>

              {/* Comment 2 */}
              <div className="comment">
                <div className="comment-avatar">
                  <i className="bi bi-person-circle"></i>
                </div>
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">Jane Smith</span>
                    <span className="comment-date">1 week ago</span>
                  </div>
                  <p className="comment-text">
                    Could you elaborate more on the implementation section? 
                    Some code examples would be really helpful for beginners.
                  </p>
                  <button className="comment-reply">Reply</button>
                </div>
              </div>

              {/* Comment Form */}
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
      </main>
    </Layout>
  );
};

export default BlogPostPage;