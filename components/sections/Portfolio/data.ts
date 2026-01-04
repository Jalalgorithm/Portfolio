import { PortfolioItem } from './types';

export const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: 'Data Visualization Dashboard',
    category: 'visualization',
    image: 'src/assets/img/portfolio/portfolio-1.jpg',
    description: 'Interactive dashboard showing key business metrics',
    details: {
      client: 'ASU Company',
      date: 'March 2020',
      technologies: ['Tableau', 'Python', 'SQL'],
      url: '#'
    }
  },
  {
    id: 2,
    title: 'Customer Segmentation Model',
    category: 'machine-learning',
    image: 'src/assets/img/portfolio/portfolio-2.jpg',
    description: 'Machine learning model for customer segmentation',
    details: {
      client: 'Retail Corp',
      date: 'June 2021',
      technologies: ['Python', 'Scikit-learn', 'Pandas'],
      url: '#'
    }
  },
  {
    id: 3,
    title: 'Sales Forecast Visualization',
    category: 'visualization',
    image: 'src/assets/img/portfolio/portfolio-3.jpg',
    description: 'Predictive sales forecasting with visualization',
    details: {
      client: 'E-commerce Platform',
      date: 'September 2021',
      technologies: ['Power BI', 'R', 'Time Series'],
      url: '#'
    }
  },
  {
    id: 4,
    title: 'Sentiment Analysis Engine',
    category: 'machine-learning',
    image: 'src/assets/img/portfolio/portfolio-4.jpg',
    description: 'NLP model for sentiment analysis of customer reviews',
    details: {
      client: 'Tech Startup',
      date: 'January 2022',
      technologies: ['TensorFlow', 'NLP', 'Python'],
      url: '#'
    }
  },
  {
    id: 5,
    title: 'Image Recognition System',
    category: 'deep-learning',
    image: 'src/assets/img/portfolio/portfolio-5.jpg',
    description: 'Deep learning model for image classification',
    details: {
      client: 'Medical Imaging',
      date: 'April 2022',
      technologies: ['PyTorch', 'CNN', 'Computer Vision'],
      url: '#'
    }
  },
  {
    id: 6,
    title: 'Real-time Analytics Dashboard',
    category: 'visualization',
    image: 'src/assets/img/portfolio/portfolio-6.jpg',
    description: 'Real-time data streaming and visualization',
    details: {
      client: 'Financial Services',
      date: 'August 2022',
      technologies: ['Kafka', 'React', 'D3.js'],
      url: '#'
    }
  },
  {
    id: 7,
    title: 'Fraud Detection System',
    category: 'machine-learning',
    image: 'src/assets/img/portfolio/portfolio-1.jpg',
    description: 'ML model for detecting fraudulent transactions',
    details: {
      client: 'Banking Institution',
      date: 'November 2022',
      technologies: ['XGBoost', 'Anomaly Detection', 'AWS'],
      url: '#'
    }
  },
  {
    id: 8,
    title: 'Neural Style Transfer',
    category: 'deep-learning',
    image: 'src/assets/img/portfolio/portfolio-12.jpg',
    description: 'Applying artistic styles to images using neural networks',
    details: {
      client: 'Creative Agency',
      date: 'February 2023',
      technologies: ['TensorFlow', 'GANs', 'Neural Networks'],
      url: '#'
    }
  }
];

export const portfolioFilters = [
  { id: 'all', label: 'All' },
  { id: 'visualization', label: 'Visualization' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'deep-learning', label: 'Deep Learning' }
] as const;