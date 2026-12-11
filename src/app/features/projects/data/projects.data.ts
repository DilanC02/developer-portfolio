import { Project } from '../models/project.model';

export const PROJECTS: readonly Project[] = [
  {
    id: 1,
    slug: 'developer-portfolio',
    title: 'Developer Portfolio',

    description:
      'Portafolio personal desarrollado con Angular para presentar ' +
      'mi perfil profesional, formación académica, habilidades ' +
      'y proyectos de software.',

    details:
      'Aplicación web desarrollada desde cero mediante una ' +
      'arquitectura modular, componentes standalone, TypeScript ' +
      'y un sistema de diseño personalizado. El proyecto utiliza ' +
      'control de versiones, pruebas automatizadas y documentación ' +
      'continua como parte de su proceso de desarrollo.',

    category: 'Frontend',
    status: 'En desarrollo',

    image: 'images/projects/developer-portfolio.png',
    imageAlt: 'Captura de la página principal de Developer Portfolio',

    technologies: [
      'Angular',
      'TypeScript',
      'HTML5',
      'SCSS',
      'Vitest'
    ],

    features: [
      'Arquitectura basada en componentes standalone',
      'Diseño adaptable a dispositivos móviles',
      'Sistema de diseño personalizado',
      'Perfil profesional con Bento Grid',
      'Pruebas automatizadas',
      'Documentación y control de versiones'
    ],

    repositoryUrl:
      'https://github.com/DilanC02/developer-portfolio',

    featured: true
  }
];
