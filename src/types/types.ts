// types.ts
export type PortfolioFilter = 'all' | 'web' | 'mobile' | 'data-science' | 'machine-learning';

export interface PortfolioFilterItem {
  id: PortfolioFilter;
  label: string;
}


export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  created_at: string;
}

export interface Author {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_verified: boolean;
}

export interface BlogImage {
  id: string | null;
  image_url: string;
  caption: string;
  alt_text: string;
  order: number;
  is_featured: boolean;
  image_type: string;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: Author | string;
  featured_image_url: string;
  featured_image?: string;
  featured_image_alt?: string;
  category: Category | string;
  tags: string[];
  status: string;
  is_featured: boolean;
  allow_comments: boolean;
  created_at: string;
  updated_at: string;
  published_at: string;
  view_count: number;
  total_images: number;
  co_authors: any[];
  gallery_images: any[];
  all_images: BlogImage[];
  meta_title?: string;
  meta_description?: string;
  
  // For backward compatibility with existing code
  image?: string;
  date?: string;
  readTime?: string;
  read_time?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// types.ts
export interface ProjectOwner {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_verified: boolean;
}

export interface GalleryImage {
  id: string;
  image_url: string;
  image_type: string;
  caption: string | null;
  alt_text: string;
  order: number;
  is_featured: boolean;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  owner: string | ProjectOwner;
  description: string;
  project_type: string;
  featured_image_url: string;
  total_images: number;
  technologies_list: string[];
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  completion_date: string;
  gallery_images: GalleryImage[];
  // Additional fields from detail response
  client_name?: string;
  client_url?: string;
  project_url?: string;
  github_url?: string;
  meta_title?: string;
  meta_description?: string;
  updated_at?: string;
  all_images?: GalleryImage[];
}

export interface ProjectsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Project[];
}