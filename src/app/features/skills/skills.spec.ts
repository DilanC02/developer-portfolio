import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Skills } from './skills';

import { Language } from '../../core/services/language';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;
  let language: Language;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(Skills);

    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem('portfolio-language');

    document.documentElement.lang = 'es';
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the skills heading', () => {
    expect(element.querySelector('h3')?.textContent).toContain('Stack tecnológico');
  });

  it('should render twelve technologies', () => {
    expect(element.querySelectorAll('.technology-item').length).toBe(12);
  });

  it('should display Angular and TypeScript', () => {
    expect(element.textContent).toContain('Angular');

    expect(element.textContent).toContain('TypeScript');
  });

  it('should translate the heading to English', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('h3')?.textContent).toContain('Tech stack');
  });

  it('should translate technology categories', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    const categories = Array.from(element.querySelectorAll('.technology-category')).map((item) =>
      item.textContent?.trim(),
    );

    expect(categories).toContain('Language');

    expect(categories).toContain('Styling');

    expect(categories).toContain('Version control');

    expect(categories).toContain('Testing');

    expect(categories).toContain('CI/CD');

    expect(categories).toContain('Deployment');
  });

  it('should preserve technology names in English', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.textContent).toContain('Angular');

    expect(element.textContent).toContain('TypeScript');

    expect(element.querySelectorAll('.technology-item').length).toBe(12);
  });

  it('should render the complete professional technology stack', () => {
    const names = Array.from(element.querySelectorAll('.technology-name')).map((item) =>
      item.textContent?.trim(),
    );

    expect(names).toEqual([
      'Angular',
      'TypeScript',
      'JavaScript',
      'Python',
      'HTML5',
      'CSS3',
      'SCSS',
      'Git',
      'GitHub',
      'Vitest',
      'GitHub Actions',
      'GitHub Pages',
    ]);
  });

  it('should not display duplicated technologies', () => {
    const names = Array.from(element.querySelectorAll('.technology-name')).map((item) =>
      item.textContent?.trim(),
    );

    expect(new Set(names).size).toBe(names.length);
  });

  it('should display testing and deployment categories in Spanish', () => {
    const categories = Array.from(element.querySelectorAll('.technology-category')).map((item) =>
      item.textContent?.trim(),
    );

    expect(categories).toContain('Pruebas');

    expect(categories).toContain('CI/CD');

    expect(categories).toContain('Despliegue');
  });

  it('should describe academic and personal project technologies', () => {
    const description = element.querySelector('.description')?.textContent;

    expect(description).toContain('proyectos académicos');

    expect(description).toContain('personales');

    expect(description).toContain('despliegue');
  });
});
