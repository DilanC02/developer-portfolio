# Developer Portfolio — Dilan Calderón

[![Continuous Integration](https://github.com/DilanC02/developer-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/DilanC02/developer-portfolio/actions/workflows/ci.yml)

[![Deployment](https://github.com/DilanC02/developer-portfolio/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/DilanC02/developer-portfolio/actions/workflows/deploy.yml)

[![Live Demo](https://img.shields.io/badge/Live-Demo-2563eb)](https://dilanc02.github.io/developer-portfolio/)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Angular](https://img.shields.io/badge/Angular-22-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6)
![SCSS](https://img.shields.io/badge/SCSS-Styles-CC6699)
![Tests](https://img.shields.io/badge/tests-218%20passed-brightgreen)
![Coverage](https://img.shields.io/badge/coverage-98.58%25-brightgreen)
![Status](https://img.shields.io/badge/status-stable-brightgreen)

## Overview

Developer Portfolio is a personal web application developed
to showcase my professional profile, technical skills,
academic background and software development projects.

The project focuses on modern frontend development,
maintainable architecture, accessibility, responsive design,
automated testing and web performance.

It is being developed incrementally through versioned
iterations, following professional software development
and version control practices.

## Live Demo

[Visit the published portfolio](https://dilanc02.github.io/developer-portfolio/).

Hosted on GitHub Pages over HTTPS, with automated deployment from `main`.

## About the Developer

**Dilan Calderón**

Computer Science student at ESPAM MFL, Ecuador.

Interested in software engineering, web development,
application architecture and technological solutions.

- GitHub: [DilanC02](https://github.com/DilanC02)
- LinkedIn: [Dilan Calderón](https://www.linkedin.com/in/dilan-calder%C3%B3n-432053202/)
- Country: Ecuador
- University: ESPAM MFL

## Features

### Professional Profile

- Personal introduction and professional avatar.
- Academic background.
- Twelve technologies covering development, testing and deployment.
- Professional interests and objectives.
- Responsive Bento Grid layout.

### Project Showcase

- Reusable project cards.
- Technology and category filters.
- Expandable project descriptions.
- Repository links.
- Optional live demonstration links, including the deployed portfolio.
- Project status indicators.
- Image loading fallback.
- Optimized WebP project previews.

### Contact

- Reactive contact form.
- Input validation and whitespace validation.
- Message preview generation.
- Clipboard integration.
- GitHub profile integration.
- Professional email and LinkedIn links; optional resume link (pending).
- Email client integration with encoded mailto URLs and isolated navigation tests.

The contact form operates on the client side.
It does not automatically send emails or store messages
on a remote server.

### User Experience

- Light, dark and system appearance modes.
- Spanish and English internationalization.
- Persistent preferences using localStorage.
- Active navigation based on scroll position.
- Reading progress indicator.
- Back-to-top button.
- Scroll reveal animations using Intersection Observer.
- Reduced motion accessibility support.
- Custom SVG favicon.
- Responsive mobile, tablet and desktop layouts.

### Performance and Quality

- WebP image optimization.
- Reusable Python image optimizer.
- Separation of original and production assets.
- Automated unit and component tests.
- Minimum code coverage thresholds.
- Production bundle budgets.
- Prettier code formatting.
- Dependency vulnerability auditing.
- Automated verification scripts.

### SEO and Social Sharing

- Static canonical URL, Open Graph and Twitter Card metadata.
- ProfilePage and Person JSON-LD structured data.
- Sitemap for the single public page.
- Bilingual page title and description; static Spanish social metadata.
- Reproducible social preview generation with Python and Pillow.

## Technology Stack

| Technology             | Purpose                               |
| ---------------------- | ------------------------------------- |
| Angular 22             | Frontend framework                    |
| TypeScript 6           | Application development               |
| HTML5                  | Semantic structure                    |
| SCSS                   | Responsive styling and design system  |
| Angular Signals        | Reactive state management             |
| Angular Reactive Forms | Form management                       |
| RxJS                   | Reactive programming support          |
| Vitest 5               | Automated testing                     |
| V8 Coverage            | Code coverage reporting               |
| jsdom                  | DOM testing environment               |
| Prettier               | Code formatting                       |
| Python                 | Image optimization                    |
| Pillow                 | Image processing                      |
| Git                    | Version control                       |
| GitHub                 | Repository management                 |
| GitHub Actions         | Continuous integration and deployment |
| GitHub Pages           | Public static hosting                 |
| Lighthouse             | Web quality auditing                  |

## Application Architecture

The application uses a modular, feature-based architecture
with standalone Angular components.

```text
developer-portfolio/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── assets-source/
│   └── images/
├── docs/
│   └── screenshots/
├── public/
│   ├── images/
│   ├── favicon.svg
│   └── sitemap.xml
├── scripts/
│   ├── generate_social_preview.py
│   ├── optimize_images.py
│   └── requirements.txt
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── i18n/
│   │   │   └── services/
│   │   ├── features/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── education/
│   │   │   ├── hero/
│   │   │   ├── projects/
│   │   │   └── skills/
│   │   ├── layout/
│   │   │   ├── footer/
│   │   │   └── header/
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   └── directives/
│   │   └── app.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── .gitattributes
├── .gitignore
├── .prettierignore
├── .prettierrc
├── angular.json
├── package.json
├── package-lock.json
├── CHANGELOG.md
└── README.md
```

### Architecture Responsibilities

| Layer         | Responsibility                           |
| ------------- | ---------------------------------------- |
| Core          | Global services and internationalization |
| Features      | Independent portfolio sections           |
| Layout        | Navigation and page structure            |
| Shared        | Reusable components and directives       |
| Public        | Production-ready static resources        |
| Assets Source | Original, unoptimized images             |
| Scripts       | Development automation                   |
| Docs          | Project documentation and screenshots    |
| Workflows     | Automated quality checks and deployment  |

## Getting Started

### Development Environment

The project was developed and tested using:

- Node.js 24.22.0
- npm 11.19.1
- Angular CLI 22.3.1
- Python 3.13 for image optimization and social preview generation

### Clone the Repository

```bash
git clone https://github.com/DilanC02/developer-portfolio.git
cd developer-portfolio
```

### Install Dependencies

```bash
npm ci
```

### Start the Development Server

```bash
npm start
```

Open the application at:

http://localhost:4200

## Available Scripts

| Command                   | Description                             |
| ------------------------- | --------------------------------------- |
| `npm start`               | Start the development server            |
| `npm run build`           | Build the application                   |
| `npm run build:prod`      | Generate a production build             |
| `npm run build:pages`     | Build for the GitHub Pages subdirectory |
| `npm test`                | Run automated tests                     |
| `npm run test:ci`         | Run tests without watch mode            |
| `npm run test:coverage`   | Generate code coverage                  |
| `npm run optimize:images` | Optimize source images                  |
| `npm run generate:social` | Generate the social preview PNG         |
| `npm run format`          | Format source code                      |
| `npm run format:check`    | Validate code formatting                |
| `npm run audit`           | Audit project dependencies              |
| `npm run audit:prod`      | Audit production dependencies           |
| `npm run verify`          | Run coverage, build and security checks |

Generate the social preview after installing the Python requirements with `npm run generate:social`.

## Production Build

```bash
npm run build:prod
```

The generated application is located in:

```text
dist/developer-portfolio/browser/
```

To preview the production build locally:

```bash
npx --yes http-server dist/developer-portfolio/browser -p 8080 -c-1
```

Open:

http://localhost:8080

## Quality Assurance

### Automated Testing

The application contains unit and component tests covering:

- Application initialization.
- Global services.
- Theme management.
- Internationalization.
- Scroll behavior.
- Responsive navigation controls.
- Project filtering.
- Image loading errors.
- Contact form validation.
- Clipboard success and error handling.
- Optional professional contact links.
- Animation directives.

### Test Results

| Metric                                             | Result |
| -------------------------------------------------- | -----: |
| Application version                                |  1.0.0 |
| Automated tests passed                             |    218 |
| Test files passed                                  |     18 |
| Automated tests failed                             |      0 |
| Sprint 07 local acceptance checks passed           |     16 |
| Initial public deployment acceptance checks passed |     10 |
| Live demo integration checks passed                |      6 |
| Formatting warnings                                |      0 |

Sprint 09 manual checks: contact 10/10, profile and skills 12/12, SEO 10/10, GitHub profile configuration 7/7, final functional audit 31/31 (70/70 cumulative checks, including repeated checks).

### Code Coverage

| Metric     | Required | Actual |
| ---------- | -------: | -----: |
| Statements |      95% | 98.68% |
| Branches   |      90% | 94.31% |
| Functions  |      95% | 96.47% |
| Lines      |      95% | 98.58% |

Run the coverage report:

```bash
npm run test:coverage
```

The HTML coverage report is generated in:

```text
coverage/developer-portfolio/index.html
```

### Coverage Evolution

| Metric          | Sprint 07 Baseline | Current |
| --------------- | -----------------: | ------: |
| Statements      |             91.64% |  98.68% |
| Branches        |             84.94% |  94.31% |
| Functions       |             81.92% |  96.47% |
| Lines           |             91.31% |  98.58% |
| Automated tests |                130 |     218 |

### Verification Pipeline

```bash
npm run format:check
npm run verify
```

The verification command runs:

1. Automated tests with minimum coverage thresholds.
2. Production build.
3. Dependency vulnerability audit.

### Security

The latest npm audit reported zero known dependency
vulnerabilities on December 11, 2026.

This result does not guarantee the absence of all
application security vulnerabilities.

## Performance

### Image Optimization

Production images are generated from original PNG assets
using Python and Pillow.

| Image               |    Original | Optimized | Reduction |
| ------------------- | ----------: | --------: | --------: |
| Professional avatar | 1,823,402 B |  48,804 B |    97.32% |
| Project preview     |   437,311 B |  39,224 B |    91.03% |
| Total               | 2,260,713 B |  88,028 B |    96.11% |

Original images remain available in `assets-source/`.

The two optimized WebP images are included in production, alongside a separate 1200 × 630 PNG social preview (43,504 bytes).

### Reproduce Image Optimization

Install the Python requirements:

```bash
python -m pip install -r scripts/requirements.txt
```

Generate optimized assets:

```bash
npm run optimize:images
```

The optimizer preserves the original source files and
generates WebP versions for production.

### Production Bundle

| Resource                |  Raw Size |
| ----------------------- | --------: |
| JavaScript              | 275.37 kB |
| CSS                     |   4.20 kB |
| Initial bundle          | 279.57 kB |
| Estimated transfer size |  69.11 kB |

### v1.0.0 Candidate Lighthouse Results

Local production build, December 11, 2026:

| Run    | Mobile performance | Desktop performance |
| ------ | -----------------: | ------------------: |
| 1      |                 94 |                  94 |
| 2      |                 94 |                  95 |
| 3      |                 90 |                  95 |
| Median |                 94 |                  95 |
| Mean   |              92.67 |               94.67 |

Accessibility, Best Practices and SEO scored 100 in all six runs. Seven of eight median targets (95) were met; mobile performance of 94 was accepted as an exception. Public v1.0.0 results are pending.

### Historical Lighthouse Results (Sprint 07)

Local production-build audits conducted during Sprint 07
reported the following results:

| Category             | Mobile | Desktop |
| -------------------- | -----: | ------: |
| Performance (median) |    100 |     100 |
| Accessibility        |    100 |     100 |
| Best Practices       |    100 |     100 |
| SEO                  |    100 |     100 |

Repeated performance measurements:

| Run    | Mobile | Desktop |
| ------ | -----: | ------: |
| 1      |     95 |      91 |
| 2      |    100 |     100 |
| 3      |    100 |     100 |
| Median |    100 |     100 |
| Mean   |  98.33 |   97.00 |

The accessibility, best practices and SEO scores were
recorded in a separate audit.

These are local laboratory measurements obtained before
the final source formatting changes. Results may vary
depending on hardware, browser, network conditions
and hosting infrastructure.

### Historical Public Deployment Lighthouse Results (v0.9.0 preparation)

Measured on December 11, 2026, before the final live-demo link change:

| Category                           | Mobile | Desktop |
| ---------------------------------- | -----: | ------: |
| Performance (median of three runs) |     93 |      95 |
| Accessibility                      |    100 |     100 |
| Best Practices                     |    100 |     100 |
| SEO                                |    100 |     100 |

| Performance run | Mobile | Desktop |
| --------------- | -----: | ------: |
| 1               |     93 |      95 |
| 2               |     93 |      95 |
| 3               |     94 |      95 |

Accessibility, Best Practices and SEO were measured in the initial public audit.
The mobile performance median is two points below the internal target of 95.
These laboratory measurements are not a guarantee of future performance.

## Screenshots

The seven interface screenshots below are historical development captures, not screenshots of the final v1.0.0 interface. The social preview is the current release candidate asset.

### Dark Mode

![Dark Mode](docs/screenshots/home-dark.png)

### Light Mode

![Light Mode](docs/screenshots/home-light.png)

### English Interface

![English Interface](docs/screenshots/home-english.png)

### About and Skills

![About and Skills](docs/screenshots/about-dark.png)

### Project Showcase

![Projects](docs/screenshots/projects-dark.png)

### Contact Section

![Contact](docs/screenshots/contact-dark.png)

### Mobile Experience

![Mobile Experience](docs/screenshots/home-mobile.png)

### Social Preview

![Social preview](public/images/social-preview.png)

## Development Workflow

The project follows an incremental development approach
using dedicated feature branches and pull requests.

The workflow includes:

1. Feature planning.
2. Implementation.
3. Automated testing.
4. Quality verification.
5. Manual acceptance testing.
6. Documentation.
7. Pull request review.
8. Integration into the main branch.

Commit messages follow a conventional prefix structure,
including `feat`, `fix`, `perf`, `style` and `docs`.

## Continuous Integration and Deployment

- `.github/workflows/ci.yml`: runs formatting checks, tests with coverage thresholds, production compilation, dependency audits and static asset and SEO metadata checks on configured branch pushes and pull requests to `main`.
- `.github/workflows/deploy.yml`: validates and builds the application for GitHub Pages, checks SEO assets and metadata, uploads the compiled artifact and deploys it from `main` after validation succeeds.
- The Pages build uses `--base-href=/developer-portfolio/`; the conventional production build retains the root base path.
- A branch protection rule exists for `main`; CI checks passed on the release candidate branch.

```bash
npm run build:pages
```

Public URL: https://dilanc02.github.io/developer-portfolio/

## Roadmap

| Version | Milestone                      | Status            |
| ------- | ------------------------------ | ----------------- |
| 0.1.0   | Project initialization         | Completed         |
| 0.2.0   | Main interface                 | Completed         |
| 0.3.0   | Professional profile           | Completed         |
| 0.4.0   | Project showcase               | Completed         |
| 0.5.0   | Contact section                | Completed         |
| 0.6.0   | User experience improvements   | Completed         |
| 0.7.0   | Performance and code quality   | Completed         |
| 0.9.0   | CI/CD and automated deployment | Completed         |
| 1.0.0   | First stable public release    | Release candidate |
| 1.1.0   | Downloadable resume            | Planned           |
| 1.2.0   | Additional real projects       | Planned           |

## Current Limitations

- The contact form does not use a backend service.
- The mailto form requires a configured email client; messages are not sent automatically.
- The downloadable resume is pending.
- Additional real-world projects will be added over time.

## Version History

See [CHANGELOG.md](CHANGELOG.md) for details about
application updates and development milestones.

## Author

**Dilan Calderón**

Computer Science Student — ESPAM MFL

GitHub: [@DilanC02](https://github.com/DilanC02)

---

Developed as an evolving personal software engineering
portfolio, with a focus on continuous learning,
maintainability and professional development.
