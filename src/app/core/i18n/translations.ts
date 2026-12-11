import { LanguageCode } from './language.model';

import { PROJECTS_ES, PROJECTS_EN } from './projects.translations';

import { CONTACT_ES, CONTACT_EN } from './contact.translations';
import { SEO_ES, SEO_EN } from './seo.translations';
const ES = {
  // Common
  ...PROJECTS_ES,
  ...CONTACT_ES,
  ...SEO_ES,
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
  'hero.status': 'Abierto a oportunidades profesionales',
  'hero.greeting': 'Hola, mi nombre es',
  'hero.role': 'Desarrollador de software en formación',

  'hero.description':
    'Estudiante de Computación en la ESPAM MFL, enfocado en el desarrollo ' +
    'de aplicaciones web y la creación de soluciones digitales funcionales, ' +
    'accesibles y mantenibles. Aplico buenas prácticas de programación, ' +
    'pruebas automatizadas y control de versiones en mis proyectos.',

  'hero.projects': 'Explorar proyectos',
  'hero.specialty': 'Desarrollo web y software',
  'hero.avatarAlt': 'Avatar ilustrado de Dilan Calderón',

  // About
  'about.label': '01 / SOBRE MÍ',
  'about.title': 'Más allá del código',

  'about.subtitle':
    'Conoce mi formación, conocimientos técnicos y trayectoria en el desarrollo de software.',

  'about.profileLabel': 'MI PERFIL',
  'about.whoAmI': '¿Quién soy?',

  'about.description':
    'Soy estudiante de Computación en la ESPAM MFL, Ecuador. ' +
    'Me interesa el desarrollo de software, especialmente la creación ' +
    'de aplicaciones web y soluciones tecnológicas. Desarrollo proyectos ' +
    'académicos y personales aplicando arquitectura modular, control ' +
    'de versiones, pruebas automatizadas y despliegue continuo. ' +
    'Busco seguir fortaleciendo mis conocimientos mediante proyectos reales ' +
    'y nuevas experiencias profesionales.',

  'about.curiosity': 'Curiosidad',
  'about.discipline': 'Disciplina',
  'about.creativity': 'Creatividad',
  'about.learning': 'Aprendizaje continuo',

  'about.locationLabel': 'MI UBICACIÓN',
  'about.locationCaption': 'Desarrollando desde Ecuador',

  'about.purposeLabel': 'MI PROPÓSITO',
  'about.goalTitle': 'Mi objetivo',

  'about.objective':
    'Crecer profesionalmente en el desarrollo de software, contribuir ' +
    'a proyectos tecnológicos reales y formar parte de equipos donde ' +
    'pueda aportar mis conocimientos, aprender de otros profesionales ' +
    'y construir soluciones eficientes, seguras y de calidad.',

  // Education
  'education.label': 'MI FORMACIÓN',
  'education.title': 'Formación académica',
  'education.degree': 'Computación',
  'education.status': 'En curso',

  // Skills
  'skills.label': 'MIS HERRAMIENTAS',
  'skills.title': 'Stack tecnológico',

  'skills.description':
    'Tecnologías y herramientas que utilizo en mis proyectos académicos ' +
    'y personales, desde el desarrollo hasta las pruebas y el despliegue.',

  'skills.framework': 'Framework',
  'skills.language': 'Lenguaje',
  'skills.frontend': 'Frontend',
  'skills.styles': 'Estilos',
  'skills.versionControl': 'Versionado',
  'skills.platform': 'Plataforma',
  'skills.testing': 'Pruebas',
  'skills.automation': 'CI/CD',
  'skills.deployment': 'Despliegue',

  // Footer
  'footer.developed': 'Diseñado y desarrollado con',
  'footer.backHome': 'Volver al inicio',
} as const;

export type TranslationKey = keyof typeof ES;

const EN: Record<TranslationKey, string> = {
  // Common
  ...PROJECTS_EN,
  ...CONTACT_EN,
  ...SEO_EN,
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
  'hero.status': 'Open to professional opportunities',
  'hero.greeting': 'Hello, my name is',
  'hero.role': 'Aspiring Software Developer',

  'hero.description':
    'Computer Science student at ESPAM MFL, focused on web application ' +
    'development and building functional, accessible and maintainable ' +
    'digital solutions. I apply good programming practices, automated ' +
    'testing and version control in my projects.',

  'hero.projects': 'Explore projects',
  'hero.specialty': 'Web and Software Development',
  'hero.avatarAlt': 'Illustrated avatar of Dilan Calderón',

  // About
  'about.label': '01 / ABOUT ME',
  'about.title': 'Beyond the code',

  'about.subtitle': 'Discover my education, technical skills and journey in software development.',

  'about.profileLabel': 'MY PROFILE',
  'about.whoAmI': 'Who am I?',

  'about.description':
    'I am a Computer Science student at ESPAM MFL, Ecuador. ' +
    'I am interested in software development, particularly building ' +
    'web applications and technological solutions. I develop academic ' +
    'and personal projects using modular architecture, version control, ' +
    'automated testing and continuous deployment. I aim to strengthen ' +
    'my knowledge through real-world projects and new professional experiences.',

  'about.curiosity': 'Curiosity',
  'about.discipline': 'Discipline',
  'about.creativity': 'Creativity',
  'about.learning': 'Continuous learning',

  'about.locationLabel': 'MY LOCATION',
  'about.locationCaption': 'Developing from Ecuador',

  'about.purposeLabel': 'MY PURPOSE',
  'about.goalTitle': 'My goal',

  'about.objective':
    'Grow professionally in software development, contribute to real-world ' +
    'technology projects and become part of teams where I can apply ' +
    'my knowledge, learn from other professionals and build efficient, ' +
    'secure and high-quality solutions.',

  // Education
  'education.label': 'MY EDUCATION',
  'education.title': 'Education',
  'education.degree': 'Computer Science',
  'education.status': 'In progress',

  // Skills
  'skills.label': 'MY TOOLS',
  'skills.title': 'Tech stack',

  'skills.description':
    'Technologies and tools I use in my academic and personal projects, ' +
    'from development to testing and deployment.',

  'skills.framework': 'Framework',
  'skills.language': 'Language',
  'skills.frontend': 'Frontend',
  'skills.styles': 'Styling',
  'skills.versionControl': 'Version control',
  'skills.platform': 'Platform',
  'skills.testing': 'Testing',
  'skills.automation': 'CI/CD',
  'skills.deployment': 'Deployment',

  // Footer
  'footer.developed': 'Designed and developed with',
  'footer.backHome': 'Back to home',
};

export const TRANSLATIONS: Readonly<
  Record<LanguageCode, Readonly<Record<TranslationKey, string>>>
> = {
  es: ES,
  en: EN,
};
