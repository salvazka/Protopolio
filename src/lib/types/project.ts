export type ProjectStatus = 'prototype' | 'functional-demo' | 'in-development' | 'completed' | 'award-winning';

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string[];
  role: string;
  status: ProjectStatus;
  year?: string;
  achievement?: string;
  technologies: string[];
  problem: string;
  solution: string;
  contributions: string[];
  features: string[];
  challenges?: string[];
  outcomes?: string[];
  /**
   * Screenshot of the project's landing/initial view.
   * Drop your image at `static/media/projects/<slug>/preview.png`.
   * If the file is missing, the UI falls back to a typographic placeholder.
   */
  preview: {
    src: string;
    alt: string;
    /** Intrinsic pixel size, set on the <img> so the browser reserves space and avoids layout shift. */
    width: number;
    height: number;
  };
  demoVideo: {
    src: string;
    poster: string;
    durationLabel: string;
    captionSrc?: string;
  };
  gallery?: {
    src: string;
    alt: string;
  }[];
  repositoryUrl?: string;
  liveUrl?: string;
};

export const statusLabels: Record<ProjectStatus, string> = {
  'prototype': 'PROTOTYPE',
  'functional-demo': 'FUNCTIONAL DEMO',
  'in-development': 'IN DEVELOPMENT',
  'completed': 'COMPLETED',
  'award-winning': 'AWARD-WINNING'
};
