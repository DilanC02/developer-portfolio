import { LanguageCode } from './language.model';
import {
  PROJECTS_ES,
  PROJECTS_EN
} from './projects.translations';

import {
  CONTACT_ES,
  CONTACT_EN
} from './contact.translations';
const ES = {
  // Common
  ...PROJECTS_ES,
  ...CONTACT_ES,
  'common.github': 'GitHub',
  'common.country': 'Ecuador',
  'common.skipContent': 'Saltar al contenido',
  'common.backToTop': 'Volver arriba',

  // Navigation
  'nav.home': 'Inicio',
  'nav.about': 'Sobre mí',
  'nav.skills': 'Habilidades',
  'nav.education': 'Educación',
  'nav.projects': 'Proyectos',
  'nav.contact': 'Contacto',
  'nav.openMenu': 'Abrir menú',
  'nav.closeMenu': 'Cerrar menú',
  'nav.navigation': 'Navegación principal',
  'nav.homeLabel': 'Dilan Calderón - Inicio',

  // Theme
  'theme.light': 'Modo claro',
  'theme.dark': 'Modo oscuro',
  'theme.system': 'Tema del sistema',
  'theme.select': 'Seleccionar tema',

  // Language
  'language.select': 'Seleccionar idioma',

  // Hero
  'hero.status': 'Aprendiendo y construyendo',
  'hero.greeting': 'Hola, mi nombre es',
  'hero.role': 'Estudiante de Computación',

  'hero.description':
    'Transformando ideas en soluciones digitales mediante código, ' +
    'creatividad y tecnología. Apasionado por el desarrollo de software ' +
    'y el aprendizaje continuo.',

  'hero.projects': 'Explorar proyectos',
  'hero.specialty': 'Desarrollo de software',
  'hero.avatarAlt': 'Avatar ilustrado de Dilan Calderón',

  // About
  'about.label': '01 / SOBRE MÍ',
  'about.title': 'Más allá del código',

  'about.subtitle':
    'Conoce mi perfil, formación y camino en el desarrollo de software.',

  'about.profileLabel': 'MI PERFIL',
  'about.whoAmI': '¿Quién soy?',

  'about.description':
    'Soy estudiante de la carrera de Computación, interesado en ' +
    'el desarrollo de software y la creación de soluciones digitales. ' +
    'Me motiva aprender nuevas tecnologías, resolver problemas y ' +
    'mejorar continuamente mis habilidades como desarrollador.',

  'about.curiosity': 'Curiosidad',
  'about.discipline': 'Disciplina',
  'about.creativity': 'Creatividad',
  'about.learning': 'Aprendizaje continuo',

  'about.locationLabel': 'MI UBICACIÓN',
  'about.locationCaption': 'Aprendiendo desde Ecuador',

  'about.purposeLabel': 'MI PROPÓSITO',
  'about.goalTitle': 'Mi objetivo',

  'about.objective':
    'Convertirme en un profesional capaz de diseñar y desarrollar ' +
    'soluciones tecnológicas eficientes, seguras y de calidad.',

  // Education
  'education.label': 'MI FORMACIÓN',
  'education.title': 'Formación académica',
  'education.degree': 'Computación',
  'education.status': 'En curso',

  // Skills
  'skills.label': 'MIS HERRAMIENTAS',
  'skills.title': 'Stack tecnológico',

  'skills.description':
    'Tecnologías que utilizo para construir este portafolio.',

  'skills.framework': 'Framework',
  'skills.language': 'Lenguaje',
  'skills.frontend': 'Frontend',
  'skills.styles': 'Estilos',
  'skills.versionControl': 'Versionado',
  'skills.platform': 'Plataforma',

  // Footer
  'footer.developed': 'Diseñado y desarrollado con',
  'footer.backHome': 'Volver al inicio'
} as const;

export type TranslationKey = keyof typeof ES;

const EN: Record<TranslationKey, string> = {
  // Common
  ...PROJECTS_EN,
  ...CONTACT_EN,
  'common.github': 'GitHub',
  'common.country': 'Ecuador',
  'common.skipContent': 'Skip to content',
  'common.backToTop': 'Back to top',
  // Navigation
  'nav.home': 'Home',
  'nav.about': 'About me',
  'nav.skills': 'Skills',
  'nav.education': 'Education',
  'nav.projects': 'Projects',
  'nav.contact': 'Contact',
  'nav.openMenu': 'Open menu',
  'nav.closeMenu': 'Close menu',
  'nav.navigation': 'Main navigation',
  'nav.homeLabel': 'Dilan Calderón - Home',

  // Theme
  'theme.light': 'Light mode',
  'theme.dark': 'Dark mode',
  'theme.system': 'System theme',
  'theme.select': 'Select theme',

  // Language
  'language.select': 'Select language',

  // Hero
  'hero.status': 'Learning and building',
  'hero.greeting': 'Hello, my name is',
  'hero.role': 'Computer Science Student',

  'hero.description':
    'Turning ideas into digital solutions through code, ' +
    'creativity and technology. Passionate about software development ' +
    'and continuous learning.',

  'hero.projects': 'Explore projects',
  'hero.specialty': 'Software Development',
  'hero.avatarAlt': 'Illustrated avatar of Dilan Calderón',

  // About
  'about.label': '01 / ABOUT ME',
  'about.title': 'Beyond the code',

  'about.subtitle':
    'Discover my background, education and journey in software development.',

  'about.profileLabel': 'MY PROFILE',
  'about.whoAmI': 'Who am I?',

  'about.description':
    'I am a Computer Science student interested in software ' +
    'development and building digital solutions. I am motivated ' +
    'to learn new technologies, solve problems and continuously ' +
    'improve my skills as a developer.',

  'about.curiosity': 'Curiosity',
  'about.discipline': 'Discipline',
  'about.creativity': 'Creativity',
  'about.learning': 'Continuous learning',

  'about.locationLabel': 'MY LOCATION',
  'about.locationCaption': 'Learning from Ecuador',

  'about.purposeLabel': 'MY PURPOSE',
  'about.goalTitle': 'My goal',

  'about.objective':
    'Become a professional capable of designing and developing ' +
    'efficient, secure and high-quality technological solutions.',

  // Education
  'education.label': 'MY EDUCATION',
  'education.title': 'Education',
  'education.degree': 'Computer Science',
  'education.status': 'In progress',

  // Skills
  'skills.label': 'MY TOOLS',
  'skills.title': 'Tech stack',

  'skills.description':
    'Technologies I use to build this portfolio.',

  'skills.framework': 'Framework',
  'skills.language': 'Language',
  'skills.frontend': 'Frontend',
  'skills.styles': 'Styling',
  'skills.versionControl': 'Version control',
  'skills.platform': 'Platform',

  // Footer
  'footer.developed': 'Designed and developed with',
  'footer.backHome': 'Back to home'
};

export const TRANSLATIONS: Readonly<
  Record<
    LanguageCode,
    Readonly<Record<TranslationKey, string>>
  >
> = {
  es: ES,
  en: EN
};
