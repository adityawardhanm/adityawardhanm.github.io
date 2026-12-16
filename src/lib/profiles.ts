export interface Profile {
  id: string;
  title: string;
  role: string;
  tagline: string;
  byline: string;
}

export const PROFILES: Profile[] = [
  {
    id: 'ml-engineer',
    title: 'Junior ML Engineer',
    role: 'Machine Learning Engineer',
    tagline: 'Applied ML · Generative Modelling · Deep Learning',
    byline:
      'Building practical machine learning systems, from data preparation and model development to evaluation and optimisation.',
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision Engineer',
    role: 'Computer Vision Engineer',
    tagline: 'Image Processing · Visual Learning · Multispectral Imaging',
    byline:
      'Developing vision systems for complex visual data, including industrial inspection, document understanding and image-based learning.',
  },
  {
    id: 'robotics',
    title: 'Robotics Software Engineer',
    role: 'Robotics Software Engineer',
    tagline: 'ROS2 · Robot Perception · Simulation',
    byline:
      'Building intelligent robotic systems through software, perception, simulation and hardware integration.',
  },
  {
    id: 'embedded-ai',
    title: 'Embedded AI Engineer',
    role: 'Embedded AI Engineer',
    tagline: 'GPU Computing · Edge AI · Systems Engineering',
    byline:
      'Optimising intelligent software for resource-constrained and hardware-accelerated computing environments.',
  },
];

type Weight = 'featured' | 'secondary' | 'hidden';

// Project slug -> per-profile weight, from the user-supplied table. A
// project absent from this map is treated as hidden under any specific
// profile (the point of a tailored view is curation) but always shown in
// the default, unfiltered view.
export const PROJECT_WEIGHT: Record<string, Partial<Record<string, Weight>>> = {
  'masters-thesis': {
    'ml-engineer': 'featured',
    'computer-vision': 'featured',
    robotics: 'hidden',
    'embedded-ai': 'secondary',
  },
  'devanagari-ocr-thesis': { 'ml-engineer': 'featured', 'computer-vision': 'featured' },
  'fea-surrogate-model': { 'ml-engineer': 'secondary' },
  'plant-village-disease-detection': { 'ml-engineer': 'secondary', 'computer-vision': 'secondary' },
  'med-axis': { 'computer-vision': 'secondary', robotics: 'featured', 'embedded-ai': 'secondary' },
  '3d-pcc-simulation': { robotics: 'featured', 'embedded-ai': 'featured' },
  'sem-robot': { robotics: 'featured' },
  'gesture-based-robot-pick-and-place': { robotics: 'secondary' },
  'cpu-scheduling': { 'ml-engineer': 'secondary', 'embedded-ai': 'featured' },
  maxima: { 'embedded-ai': 'secondary' },
};

// Skill-group names (as titled in about.astro) relevant per profile.
export const SKILL_GROUP_RELEVANCE: Record<string, string[]> = {
  'ml-engineer': ['Programming', 'ML / Deep Learning', 'Data / MLOps'],
  'computer-vision': ['Computer Vision', 'ML / Deep Learning'],
  robotics: ['Robotics & Simulation', 'Programming'],
  'embedded-ai': ['GPU / Performance', 'Platforms & Tools'],
};

// Work-experience bullets (tagged with data-exp-id in about.astro) that
// mirror a specific project's weighting, since SVQGen is the same work as
// the Master's Thesis project page.
export const EXPERIENCE_RELEVANCE: Record<string, Partial<Record<string, Weight>>> = {
  tomra: PROJECT_WEIGHT['masters-thesis'],
};

export function isProjectVisibleForProfile(slug: string, profileId: string): boolean {
  const weight = (PROJECT_WEIGHT[slug] || {})[profileId];
  return weight === 'featured' || weight === 'secondary';
}
