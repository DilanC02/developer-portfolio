import { Project } from '../models/project.model';

export const PROJECTS: readonly Project[] = [
  {
    id: 1,
    slug: 'developer-portfolio',
    title: 'Developer Portfolio',

    description: 'portfolio.description',
    details: 'portfolio.details',

    category: 'Frontend',
    status: 'En desarrollo',

    image: 'images/projects/developer-portfolio.webp',
    imageAlt: 'portfolio.imageAlt',

    technologies: ['Angular', 'TypeScript', 'HTML5', 'SCSS', 'Vitest'],

    features: [
      'portfolio.feature1',
      'portfolio.feature2',
      'portfolio.feature3',
      'portfolio.feature4',
      'portfolio.feature5',
      'portfolio.feature6',
      'portfolio.feature7',
      'portfolio.feature8',
    ],

    repositoryUrl: 'https://github.com/DilanC02/developer-portfolio',
    demoUrl: 'https://dilanc02.github.io/developer-portfolio/',

    featured: true,
  },
];
