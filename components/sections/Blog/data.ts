import { BlogPost } from './types';

// Helper function to generate placeholder images
const getPlaceholderImage = (id: number, title: string, category: string) => {
  const categoryColors: Record<string, string> = {
    'Data Visualization': '4CAF50',
    'Machine Learning': '2196F3',
    'Data Engineering': 'FF9800',
    'Data Storytelling': '9C27B0',
    'AI Ethics': 'E91E63',
    'Real-time Analytics': '00BCD4'
  };
  
  const color = categoryColors[category] || '666666';
  return `https://via.placeholder.com/600x400/${color}/FFFFFF?text=${encodeURIComponent(title.substring(0, 20))}`;
};

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'The Future of Data Visualization in 2024',
    excerpt: 'Exploring emerging trends and technologies in data visualization that will shape how we interpret data in the coming years.',
    image: 'src/assets/img/blog-post-2.jpg',
    date: 'March 15, 2024',
    author: 'Babajide Fagoroye',
    category: 'Data Visualization',
    readTime: '5 min read',
    slug: 'future-of-data-visualization-2024'
  },
  {
    id: 2,
    title: 'Machine Learning Algorithms Every Data Scientist Should Know',
    excerpt: 'A comprehensive guide to essential machine learning algorithms and their practical applications in real-world scenarios.',
    image: 'src/assets/img/blog-post-3.jpg',
    date: 'March 10, 2024',
    author: 'Babajide Fagoroye',
    category: 'Machine Learning',
    readTime: '8 min read',
    slug: 'machine-learning-algorithms-guide'
  },
  {
    id: 3,
    title: 'Building Scalable Data Pipelines with Modern Tools',
    excerpt: 'How to design and implement robust data pipelines that can scale with your business needs using modern cloud technologies.',
    image: 'src/assets/img/blog-post-big.jpg',
    date: 'March 5, 2024',
    author: 'Babajide Fagoroye',
    category: 'Data Engineering',
    readTime: '6 min read',
    slug: 'scalable-data-pipelines'
  },
  {
    id: 4,
    title: 'The Art of Storytelling with Data',
    excerpt: 'Learn how to transform raw data into compelling narratives that drive decision-making and create impact.',
    image: getPlaceholderImage(4, 'The Art of Storytelling with Data', 'Data Storytelling'),
    date: 'February 28, 2024',
    author: 'Babajide Fagoroye',
    category: 'Data Storytelling',
    readTime: '4 min read',
    slug: 'storytelling-with-data'
  },
  {
    id: 5,
    title: 'Ethical Considerations in AI and Machine Learning',
    excerpt: 'Exploring the ethical implications of AI systems and how to build responsible machine learning models.',
    image: getPlaceholderImage(5, 'Ethical Considerations in AI and Machine Learning', 'AI Ethics'),
    date: 'February 20, 2024',
    author: 'Babajide Fagoroye',
    category: 'AI Ethics',
    readTime: '7 min read',
    slug: 'ethical-ai-considerations'
  },
  {
    id: 6,
    title: 'Real-time Analytics: Technologies and Best Practices',
    excerpt: 'A deep dive into technologies powering real-time analytics and best practices for implementation.',
    image: getPlaceholderImage(6, 'Real-time Analytics: Technologies and Best Practices', 'Real-time Analytics'),
    date: 'February 15, 2024',
    author: 'Babajide Fagoroye',
    category: 'Real-time Analytics',
    readTime: '9 min read',
    slug: 'real-time-analytics-guide'
  }
];

export const blogCategories = [
  'All',
  'Data Visualization',
  'Machine Learning',
  'Data Engineering',
  'Data Storytelling',
  'AI Ethics',
  'Real-time Analytics'
];