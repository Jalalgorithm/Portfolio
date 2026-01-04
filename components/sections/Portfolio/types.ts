export interface PortfolioItem {
  id: number;
  title: string;
  category: 'visualization' | 'machine-learning' | 'deep-learning' | 'all';
  image: string;
  description: string;
  details?: {
    client?: string;
    date?: string;
    technologies?: string[];
    url?: string;
  };
}

export type PortfolioFilter = 'all' | 'visualization' | 'machine-learning' | 'deep-learning';