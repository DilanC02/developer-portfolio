# Changelog

All notable changes to Developer Portfolio are documented
in this file.

The project follows an incremental versioned development
process.

## [1.0.0] - Unreleased

### Added

- Professional email and LinkedIn integration.
- Twelve technologies in the professional skills section.
- Canonical URL, Open Graph, Twitter Cards, ProfilePage/Person JSON-LD and sitemap.
- Reproducible 1200 × 630 social preview PNG and `generate:social` command.
- Dedicated bilingual SEO translations and CI/CD checks for SEO assets and metadata.

### Changed

- Updated professional biography, availability and development goals in Spanish and English.
- Isolated mailto navigation with an Angular injection token for deterministic tests.
- Increased automated tests from 200 to 218 in the audited candidate.
- Updated the official portfolio status to Completed; final test verification pending.

### Fixed

- jsdom navigation warnings during contact form tests.
- Inconsistent initial and runtime page descriptions.

### Quality Assurance

The following results are from the candidate audit before the final project status change. The final test run (219 expected) is pending.

| Metric                             |                     Result |
| ---------------------------------- | -------------------------: |
| Automated tests                    |                    218/218 |
| Test files                         |                      18/18 |
| Statements                         |                     98.68% |
| Branches                           |                     94.31% |
| Functions                          |                     96.47% |
| Lines                              |                     98.58% |
| Final functional checks            |                      31/31 |
| Cumulative Sprint 09 manual checks |                      70/70 |
| Formatting warnings                |                          0 |
| npm audit / production audit       | 0 vulnerabilities reported |

### Performance

- Initial bundle: 279.57 kB (JavaScript 275.37 kB, CSS 4.20 kB).
- Estimated transfer size: 69.11 kB.
- Local Lighthouse performance runs: mobile 94, 94, 90; desktop 94, 95, 95.
- Local performance medians: mobile 94, desktop 95. Accessibility, Best Practices and SEO: 100 in all six runs.
- Mobile performance median accepted one point below the target of 95.

### Known Limitations

- Resume PDF and additional projects are pending.
- Contact form prepares email locally; no backend or automatic sending.
- Public deployment, public Lighthouse results and external social previews for v1.0.0 are pending.

## [0.9.0] - 2026-12-11

### Added

- GitHub Actions continuous integration workflow for formatting, automated tests, coverage, builds, dependency audits and asset validation.
- Automated GitHub Pages deployment workflow with separate build and deployment jobs.
- `build:pages` npm script with the repository-specific Angular base path.
- Public HTTPS portfolio and live demo link on the project card.
- Automated test for the official live demo URL.
- Dynamic CI and deployment badges and a live demo badge in the README.
- Public deployment documentation and production Lighthouse measurements.
- A branch protection rule for `main`.

### Changed

- Centralized Prettier configuration at the repository root.
- Standardized line endings using `.gitattributes`.
- Updated the optional demo link test to explicitly simulate a project without a demo.
- Increased automated tests from 199 to 200.
- Updated documentation for the public hosting and CI/CD architecture.

### Quality Assurance

| Metric                                      | Result |
| ------------------------------------------- | -----: |
| Automated tests passed                      |    200 |
| Test files passed                           |     18 |
| Initial public deployment acceptance checks |  10/10 |
| Local demo integration checks               |    6/6 |
| Statements                                  | 98.26% |
| Branches                                    | 93.97% |
| Functions                                   | 97.59% |
| Lines                                       | 98.04% |
| Formatting warnings                         |      0 |
| npm audit vulnerabilities                   |      0 |

### Performance

- Initial production bundle: 277.13 kB (JavaScript 272.93 kB, CSS 4.20 kB).
- Estimated transfer size: 68.56 kB.
- Public Lighthouse performance medians: mobile 93, desktop 95 (three runs each).
- Accessibility, Best Practices and SEO: 100 on both devices in the initial public audit.
- Lighthouse measurements precede the live demo link change; mobile performance remains two points below the internal target of 95.

### Deployment

- Public URL: https://dilanc02.github.io/developer-portfolio/
- Initial deployment and public acceptance checks completed.
- Final release deployment and branch protection enforcement are to be verified after the release pull request.

## [0.7.0] - 2026-12-11

### Added

- Reusable Python image optimization script.
- Pillow dependency configuration for image processing.
- Original image asset directory.
- Optimized WebP production images.
- V8 code coverage integration with Vitest.
- Minimum global code coverage thresholds.
- Production build automation script.
- Continuous integration test script.
- Code coverage generation script.
- Image optimization npm script.
- Prettier formatting and validation scripts.
- Dependency security audit scripts.
- Combined project verification command.
- Dedicated Prettier configuration.
- Prettier ignore configuration.
- Additional Python ignore rules.
- Custom SVG favicon integration.
- Additional automated tests for navigation and scroll.
- Tests for system theme preference changes.
- Tests for project filters and image loading failures.
- Tests for clipboard success and error handling.
- Tests for optional professional contact links.
- Performance and quality documentation.

### Changed

- Converted production PNG images to WebP.
- Reduced the resolution and size of the professional avatar.
- Optimized project preview images.
- Moved original images outside the public directory.
- Updated image references to use optimized assets.
- Standardized source formatting with Prettier.
- Improved automated test isolation.
- Removed duplicate Git ignore rules.
- Expanded the README with architecture documentation.
- Added installation and verification instructions.
- Documented the limitations of local performance audits.
- Increased automated tests from 130 to 199.

### Fixed

- Missing matchMedia support in the test environment.
- Unsupported relative module mocking in Angular tests.
- Contact profile test isolation.
- Previously uncovered project image fallback behavior.
- Inconsistent source code formatting.
- Missing custom favicon integration.

### Performance

- Reduced production image size from 2,260,713 bytes
  to 88,028 bytes.
- Achieved a total image size reduction of 96.11%.
- Achieved a 97.32% reduction in avatar image size.
- Achieved a 91.03% reduction in project preview size.
- Recorded a median Lighthouse performance score of
  100 in repeated mobile and desktop local audits.

Lighthouse results were recorded before the final
formatting changes and may vary across environments.

### Quality Assurance

| Metric                          | Result |
| ------------------------------- | -----: |
| Automated tests passed          |    199 |
| Automated test files passed     |     18 |
| Manual acceptance checks passed |     16 |
| Statements                      | 98.26% |
| Branches                        | 93.97% |
| Functions                       | 97.59% |
| Lines                           | 98.04% |
| Formatting warnings             |      0 |
| npm audit vulnerabilities       |      0 |

### Technical Metrics

- Initial production bundle: 277.07 kB.
- Estimated transfer size: 68.52 kB.
- JavaScript bundle: 272.87 kB.
- CSS bundle: 4.20 kB.
- Automated test count increased by 53.08%.
- All configured coverage thresholds exceeded.
- Production build completed successfully.

### Development Dependencies

- Added @vitest/coverage-v8 version 5.1.2.

### Developer Tools

- Added Python-based image optimization using Pillow.
- Configured Prettier source formatting.
- Added reusable npm verification commands.

## [0.6.0] - 2026-12-11

### Added

- Global theme service using Angular Signals.
- Light, dark and system appearance modes.
- Theme preference persistence.
- Global internationalization service.
- Spanish and English language support.
- Language preference persistence.
- Modular translation dictionaries.
- Language selector component.
- Theme selector component.
- Active navigation based on scroll position.
- Reading progress indicator.
- Back-to-top component.
- Reusable scroll reveal directive.
- Intersection Observer animations.
- Reduced motion accessibility support.
- Custom SVG favicon.
- Automated tests for theme, language, scroll and animations.

### Changed

- Updated the header with theme and language controls.
- Updated the global design system.
- Improved responsive navigation.
- Translated all portfolio sections.
- Translated project descriptions and filters.
- Translated contact forms and validation messages.
- Updated document language and metadata dynamically.
- Improved contact form whitespace validation.
- Updated project documentation and screenshots.
- Increased automated test coverage from 45 to 130 tests.

### Fixed

- Theme and language preference isolation in tests.
- Angular dependency injection context in directive tests.
- IntersectionObserverEntry mock typing.

### Technical Metrics

- 130 automated tests passed.
- 18 test files passed.
- Initial bundle: 277.10 kB.
- Estimated transfer size: 68.58 kB.
- No additional external dependencies.

## [0.5.0] - 2026-12-10

### Added

- Módulo independiente de contacto.
- Componente Contact.
- Componente ContactForm.
- Modelo de información profesional.
- Modelo de mensajes de contacto.
- Configuración centralizada de contacto.
- Formularios reactivos mediante Angular Reactive Forms.
- Validación de campos obligatorios.
- Validación de correo electrónico.
- Validación de longitud de campos.
- Mensajes de validación.
- Contador de caracteres.
- Preparación de mensajes.
- Copia de mensajes al portapapeles.
- Restablecimiento del formulario.
- Soporte configurable para enlaces mailto.
- Soporte configurable para LinkedIn.
- Soporte configurable para descarga de currículum.
- Captura de la sección de contacto.
- Trece nuevas pruebas automatizadas.

### Changed

- Actualización de la navegación principal.
- Ajuste del punto de adaptación del menú móvil.
- Integración del módulo de contacto.

### Tested

- 45 pruebas automatizadas aprobadas.
- 11 archivos de pruebas aprobados.
- Compilación de producción exitosa.
- Bundle inicial de 241.99 kB.

### Pending

- Configuración del correo profesional.
- Incorporación de LinkedIn.
- Incorporación del currículum PDF.

## [0.4.0] - 2026-12-10

### Added

- Módulo independiente de proyectos.
- Modelo TypeScript de proyectos.
- Catálogo centralizado de proyectos.
- Componente ProjectCard reutilizable.
- Filtros reactivos mediante Angular Signals.
- Filtrado por categoría y tecnología.
- Contador dinámico de proyectos.
- Detalles expandibles.
- Estados vacíos.
- Manejo de errores de imágenes.
- Captura real del primer proyecto.
- Enlaces a repositorios de GitHub.
- Soporte para demostraciones opcionales.
- Nuevas pruebas automatizadas.

### Changed

- Reemplazo de la sección provisional de proyectos.
- Simplificación del componente principal.
- Separación de responsabilidades.

### Tested

- 32 pruebas automatizadas aprobadas.
- 9 archivos de pruebas aprobados.
- Compilación de producción exitosa.
- Bundle inicial de 166.48 kB.

## [0.3.0] - 2026-12-10

### Added

- Sección Sobre mí.
- Diseño Bento Grid.
- Componente About.
- Componente Skills.
- Componente Education.
- Tarjeta de presentación personal.
- Tarjeta de ubicación.
- Objetivos profesionales.
- Tarjeta de código TypeScript.
- Visualización de seis tecnologías.
- Información académica.

### Changed

- Actualización de la navegación.
- Integración del perfil profesional.

### Fixed

- Separación del código de producción y pruebas
  del componente Education.
- Corrección del nombre de la captura del perfil.

### Tested

- 23 pruebas automatizadas aprobadas.

## [0.2.0] - 2026-12-10

### Added

- Arquitectura frontend basada en componentes.
- Sistema de diseño personalizado.
- Barra de navegación responsive.
- Menú móvil mediante Angular Signals.
- Presentación personal.
- Avatar personalizado.
- Enlaces a GitHub.
- Pie de página.
- Navegación mediante anclas.
- Metadatos SEO iniciales.
- Soporte para movimiento reducido.
- Captura de pantalla del portafolio.

### Changed

- Reemplazo de la interfaz predeterminada de Angular.
- Actualización de las pruebas iniciales.

### Fixed

- Carga de la imagen del avatar.

### Tested

- 9 pruebas automatizadas aprobadas.
- Compilación de producción exitosa.

## [0.1.0] - 2026-12-10

### Added

- Inicialización de Angular 22.
- Configuración de TypeScript y SCSS.
- Configuración del repositorio Git.
- Documentación inicial.
- Publicación inicial en GitHub.

### Tested

- 2 pruebas automatizadas aprobadas.
- Compilación de producción exitosa.
