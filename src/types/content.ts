export interface Article {
  slug: string;
  title: string;
  thumbnail: string;
  excerpt: string;
  date: string;
  content: string;
}

export interface Project {
  slug: string;
  title: string;
  thumbnail: string;
  techStack: string[];
  description: string;
  content: string;
  liveUrl?: string;
  repoUrl?: string;
}