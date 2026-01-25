// blogApi.ts (update existing or create new)
import axios from 'axios';

const API_BASE_URL = 'https://temitomzi.pythonanywhere.com/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  created_at: string;
  total_posts?: number;
}

export interface Author {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_verified: boolean;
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
  all_images: any[];
  meta_title?: string;
  meta_description?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface BlogPostStats {
  totalPosts: number;
  totalViews: number;
  averageReadTime: number;
}

export const blogApi = {
  // Get paginated posts
  getPosts: async (page = 1, pageSize = 10, category?: string): Promise<PaginatedResponse<BlogPost>> => {
    const params: any = { page, page_size: pageSize };
    if (category && category !== 'All') {
      params.category = category;
    }
    const response = await api.get(`/blog/posts/`, { params });
    return response.data;
  },

  // Get single post by ID or slug
  getPost: async (id : string): Promise<BlogPost> => {
    const response = await api.get(`/blog/posts/${id}/`);
    return response.data;
  },

  // Get categories with posts count
  getCategories: async (): Promise<PaginatedResponse<Category>> => {
    const response = await api.get('/blog/categories/');
    return response.data;
  },

  // Get featured posts
  getFeaturedPosts: async (limit = 3): Promise<BlogPost[]> => {
    const response = await api.get('/blog/posts/', {
      params: { is_featured: true, limit }
    });
    return response.data.results;
  },

  // Search posts
  searchPosts: async (query: string, page = 1): Promise<PaginatedResponse<BlogPost>> => {
    const response = await api.get('/blog/posts/', {
      params: { search: query, page }
    });
    return response.data;
  },

  // Get recent posts
  getRecentPosts: async (limit = 5): Promise<BlogPost[]> => {
    const response = await api.get('/blog/posts/', {
      params: { ordering: '-published_at', limit }
    });
    return response.data.results;
  },

  // Get posts by tag
  getPostsByTag: async (tag: string, page = 1): Promise<PaginatedResponse<BlogPost>> => {
    const response = await api.get('/blog/posts/', {
      params: { tags: tag, page }
    });
    return response.data;
  },

  // Get blog statistics
  getBlogStats: async (): Promise<BlogPostStats> => {
    const postsResponse = await api.get('/blog/posts/', { params: { limit: 100 } });
    const posts = postsResponse.data.results;
    
    const totalPosts = postsResponse.data.count;
    const totalViews = posts.reduce((sum: number, post: BlogPost) => sum + (post.view_count || 0), 0);
    const averageReadTime = 5; // Default value, can calculate from content
    
    return { totalPosts, totalViews, averageReadTime };
  }
};

export default blogApi;