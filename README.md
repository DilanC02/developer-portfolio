# Developer Portfolio

Portafolio web personal de Dilan Calderón.

![Version](https://img.shields.io/badge/version-0.4.0-blue)
![Angular](https://img.shields.io/badge/Angular-22-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Tests](https://img.shields.io/badge/tests-32%20passed-brightgreen)
![Status](https://img.shields.io/badge/status-in%20development-yellow)

## Descripción

Portafolio personal desarrollado desde cero para presentar
mi perfil profesional, formación académica, habilidades
técnicas y proyectos de desarrollo de software.

El proyecto utiliza una arquitectura modular, componentes
reutilizables, control de versiones y pruebas automatizadas.

## Vista previa

### Página principal

![Página principal](docs/screenshots/home-dark.png)

### Perfil profesional

![Perfil profesional](docs/screenshots/about-dark.png)

### Módulo de proyectos

![Módulo de proyectos](docs/screenshots/projects-dark.png)

## Funcionalidades actuales

- Interfaz moderna con diseño oscuro.
- Navegación responsive.
- Menú móvil interactivo.
- Presentación personal.
- Avatar personalizado.
- Sección Sobre mí.
- Diseño Bento Grid.
- Formación académica.
- Stack tecnológico.
- Tarjeta de código TypeScript.
- Objetivos profesionales.
- Catálogo de proyectos.
- Tarjetas de proyectos reutilizables.
- Filtros reactivos por categoría y tecnología.
- Contador dinámico de proyectos.
- Detalles expandibles.
- Estados vacíos.
- Manejo de errores de imágenes.
- Enlaces a repositorios de GitHub.
- Metadatos SEO iniciales.
- Pruebas automatizadas.

## Tecnologías

- Angular 22
- TypeScript
- HTML5
- SCSS
- CSS Grid
- Angular Signals
- Angular Computed Signals
- Vitest
- Git
- GitHub

## Arquitectura

El proyecto utiliza componentes standalone de Angular
y separación de responsabilidades.

- layout: navegación y pie de página.
- features: funcionalidades del portafolio.
- models: interfaces y tipos de datos.
- data: catálogo de proyectos.
- components: componentes reutilizables.
- public: recursos estáticos.
- docs: documentación y evidencias.

## Requisitos

- Node.js 24.22.0
- npm 11.19.1
- Git

## Instalación

```bash
npm ci
```

## Ejecución local

```bash
npm start
```

Abrir http://localhost:4200 en el navegador.

## Compilación

```bash
npm run build
```

## Pruebas automatizadas

```bash
npm test -- --watch=false
```

Últimos resultados registrados:

| Indicador | Resultado |
|---|---|
| Archivos de pruebas | 9 de 9 |
| Pruebas aprobadas | 32 de 32 |
| Pruebas fallidas | 0 |
| Compilación | Exitosa |
| Bundle inicial | 166.48 kB |

## Agregar nuevos proyectos

Los proyectos se administran desde el archivo:

src/app/features/projects/data/projects.data.ts

Para incorporar un nuevo proyecto se debe agregar
un objeto que cumpla con la interfaz Project.

Las tarjetas y los filtros se actualizan a partir
de los datos registrados.

## Roadmap

- [x] Configuración del entorno.
- [x] Inicialización de Angular.
- [x] Arquitectura de componentes.
- [x] Sistema de diseño.
- [x] Barra de navegación.
- [x] Presentación personal.
- [x] Avatar personalizado.
- [x] Pie de página.
- [x] Sección Sobre mí.
- [x] Diseño Bento Grid.
- [x] Sección de habilidades.
- [x] Sección de educación.
- [x] Módulo de proyectos.
- [x] Filtros reactivos.
- [x] Tarjetas reutilizables.
- [x] Detalles de proyectos.
- [ ] Sección de contacto.
- [ ] Descarga del currículum.
- [ ] Modo oscuro y claro.
- [ ] Internacionalización.
- [ ] Animaciones.
- [ ] Optimización de recursos.
- [ ] Auditoría de accesibilidad.
- [ ] Integración continua.
- [ ] Despliegue en GitHub Pages.

## Versionado

Consultar CHANGELOG.md para conocer los cambios
realizados en cada versión.

## Autor

**Dilan Calderón**

Computer Science Student | Software Development

GitHub: https://github.com/DilanC02

---

Desarrollado como parte de mi crecimiento profesional
en el área de ingeniería de software.
