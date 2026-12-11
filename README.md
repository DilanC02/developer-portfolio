# Developer Portfolio

Portafolio web personal de Dilan Calderón.

![Version](https://img.shields.io/badge/version-0.5.0-blue)
![Angular](https://img.shields.io/badge/Angular-22-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Tests](https://img.shields.io/badge/tests-45%20passed-brightgreen)
![Status](https://img.shields.io/badge/status-in%20development-yellow)

## Descripción

Portafolio personal desarrollado desde cero para presentar
mi perfil profesional, formación académica, habilidades
técnicas y proyectos de desarrollo de software.

El proyecto utiliza una arquitectura modular, componentes
reutilizables, control de versiones, formularios reactivos
y pruebas automatizadas.

## Vista previa

### Página principal

![Página principal](docs/screenshots/home-dark.png)

### Perfil profesional

![Perfil profesional](docs/screenshots/about-dark.png)

### Módulo de proyectos

![Módulo de proyectos](docs/screenshots/projects-dark.png)

### Sección de contacto

![Sección de contacto](docs/screenshots/contact-dark.png)

## Funcionalidades actuales

- Interfaz moderna con diseño oscuro.
- Navegación responsive.
- Menú móvil interactivo.
- Presentación personal y avatar personalizado.
- Perfil profesional con diseño Bento Grid.
- Formación académica.
- Stack tecnológico.
- Tarjeta de código TypeScript.
- Objetivos profesionales.
- Catálogo de proyectos.
- Tarjetas reutilizables.
- Filtros reactivos.
- Contador dinámico de proyectos.
- Detalles expandibles.
- Estados vacíos.
- Manejo de errores de imágenes.
- Sección de contacto profesional.
- Formularios reactivos.
- Validación de campos.
- Contador de caracteres.
- Preparación y copia de mensajes.
- Configuración centralizada de información de contacto.
- Enlaces a GitHub.
- Metadatos SEO iniciales.
- Pruebas automatizadas.

## Tecnologías

- Angular 22
- TypeScript
- HTML5
- SCSS
- CSS Grid
- Angular Signals
- Computed Signals
- Angular Reactive Forms
- Vitest
- Git
- GitHub

## Arquitectura

El proyecto utiliza componentes standalone de Angular
y separación de responsabilidades.

- layout: navegación y pie de página.
- features: funcionalidades del portafolio.
- models: interfaces y tipos de datos.
- data: configuración y catálogo de proyectos.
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
| Archivos de pruebas | 11 de 11 |
| Pruebas aprobadas | 45 de 45 |
| Pruebas fallidas | 0 |
| Compilación | Exitosa |
| Bundle inicial | 241.99 kB |
| Transferencia estimada | 61.90 kB |

## Agregar nuevos proyectos

Los proyectos se administran desde:

`src/app/features/projects/data/projects.data.ts`

Para incorporar un nuevo proyecto se debe agregar
un objeto que cumpla con la interfaz Project.

## Configuración de contacto

La información profesional se administra desde:

`src/app/features/contact/data/contact.data.ts`

El formulario permite validar y preparar mensajes.

El envío mediante un cliente de correo estará disponible
cuando se configure una dirección de correo profesional.

La aplicación no almacena los mensajes en una base de
datos ni realiza envíos automáticos.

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
- [x] Sección de contacto.
- [x] Formularios reactivos.
- [x] Validación de campos.
- [ ] Configuración del correo profesional.
- [ ] Incorporación de LinkedIn.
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
