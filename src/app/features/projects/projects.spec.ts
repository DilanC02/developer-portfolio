import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { Projects } from './projects';

import {
  PROJECTS
} from './data/projects.data';

import {
  Language
} from '../../core/services/language';

describe('Projects', () => {
  let component: Projects;

  let fixture: ComponentFixture<Projects>;

  let element: HTMLElement;

  let language: Language;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [Projects]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(Projects);

    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem('portfolio-language');

    document.documentElement.lang = 'es';
  });

  function selectFilter(name: string): void {
    const buttons = Array.from(
      element.querySelectorAll<HTMLButtonElement>(
        '.filter-button'
      )
    );

    const button = buttons.find(
      item => item.textContent?.trim() === name
    );

    if (!button) {
      throw new Error(`Filter not found: ${name}`);
    }

    button.click();

    fixture.detectChanges();
  }

  // ========================================
  // EXISTING TESTS
  // ========================================

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render all available projects', () => {
    expect(
      element.querySelectorAll(
        'app-project-card'
      ).length
    ).toBe(PROJECTS.length);
  });

  it('should filter frontend projects', () => {
    selectFilter('Frontend');

    const frontendProjects = PROJECTS.filter(
      project => project.category === 'Frontend'
    );

    expect(
      element.querySelectorAll(
        'app-project-card'
      ).length
    ).toBe(frontendProjects.length);
  });

  it('should display an empty state for Backend', () => {
    selectFilter('Backend');

    expect(
      element.querySelectorAll(
        'app-project-card'
      ).length
    ).toBe(0);

    expect(
      element.querySelector('.empty-state')
    ).toBeTruthy();
  });

  it('should reset the active filter', () => {
    selectFilter('Backend');

    const resetButton = element.querySelector(
      '.empty-state button'
    ) as HTMLButtonElement;

    resetButton.click();

    fixture.detectChanges();

    expect(
      element.querySelectorAll(
        'app-project-card'
      ).length
    ).toBe(PROJECTS.length);

    expect(
      element.querySelector('.empty-state')
    ).toBeNull();
  });

  it('should translate the section heading', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('h2')?.textContent
    ).toContain('My projects');
  });

  it('should translate filter labels', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    const labels = Array.from(
      element.querySelectorAll('.filter-button')
    ).map(
      button => button.textContent?.trim()
    );

    expect(labels).toContain('All');

    expect(labels).not.toContain('Todos');
  });

  it('should preserve the filter when changing languages', () => {
    selectFilter('Backend');

    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('.filter-button.active')
        ?.textContent?.trim()
    ).toBe('Backend');

    expect(
      element.querySelector('.empty-state h3')
        ?.textContent
    ).toContain('No projects in this category');
  });

  it('should reset filters in English', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    selectFilter('Backend');

    const button = element.querySelector(
      '.empty-state button'
    ) as HTMLButtonElement;

    expect(
      button.textContent
    ).toContain('View all projects');

    button.click();

    fixture.detectChanges();

    expect(
      element.querySelectorAll(
        'app-project-card'
      ).length
    ).toBe(PROJECTS.length);
  });

  // ========================================
  // NEW COVERAGE TESTS - V0.7.0
  // ========================================

  it('should filter projects by Python technology', () => {
    selectFilter('Python');

    const pythonProjects = PROJECTS.filter(
      project =>
        project.technologies.includes('Python')
    );

    expect(
      element.querySelectorAll(
        'app-project-card'
      ).length
    ).toBe(pythonProjects.length);
  });

  it('should filter full stack projects', () => {
    selectFilter('Full Stack');

    const fullStackProjects = PROJECTS.filter(
      project =>
        project.category === 'Full Stack'
    );

    expect(
      element.querySelectorAll(
        'app-project-card'
      ).length
    ).toBe(fullStackProjects.length);
  });

  it('should display the correct project count', () => {
    expect(
      element.querySelector('.projects-count')
        ?.textContent
    ).toContain(String(PROJECTS.length));
  });

  it('should display zero projects for an empty category', () => {
    selectFilter('Backend');

    expect(
      element.querySelector('.projects-count')
        ?.textContent
    ).toContain('0');
  });

  it('should preserve the Python filter in English', () => {
    selectFilter('Python');

    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('.filter-button.active')
        ?.textContent?.trim()
    ).toBe('Python');
  });
});
