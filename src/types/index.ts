/* ============================================
   SHARED TYPESCRIPT TYPES
   ============================================ */

export interface NavLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}
