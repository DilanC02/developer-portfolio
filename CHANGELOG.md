# Changelog

All notable changes to Developer Portfolio are documented
in this file.

The project follows an incremental versioned development
process.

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
