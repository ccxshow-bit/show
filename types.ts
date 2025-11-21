export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: string;
  impactFactor?: string;
  details: string;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  duration: string;
  type: string;
  status?: string;
}

export interface Award {
  id: string;
  title: string;
  year: string;
  rank: string; // e.g., "1st Prize" or "Honorary Title"
}

export interface ResearchArea {
  title: string;
  description: string;
  iconName: 'microscope' | 'dna' | 'heart-pulse' | 'leaf';
}

export interface SocialPosition {
  id: string;
  title: string;
}
