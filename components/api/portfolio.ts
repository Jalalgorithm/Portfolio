import { Project, ProjectsResponse } from "../../src/types/types";

// api.ts
const API_BASE_URL = 'https://temitomzi.pythonanywhere.com/api/v1/blog/projects';

export const fetchProjects = async (): Promise<ProjectsResponse> => {
  try {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
};

export const fetchProjectBySlug = async (slug: string): Promise<Project> => {
  try {
    const response = await fetch(`${API_BASE_URL}/${slug}/`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching project:', error);
    throw error;
  }
};

export const fetchProjectById = async (id: string): Promise<Project> => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}/`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching project:', error);
    throw error;
  }
};