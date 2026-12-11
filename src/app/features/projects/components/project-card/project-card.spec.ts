import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectCard } from './project-card';

import { PROJECTS } from '../../data/projects.data';

import { Project } from '../../models/project.model';

import { Language } from '../../../../core/services/language';

describe('ProjectCard', () => {
  let component: ProjectCard;
  let fixture: ComponentFixture<ProjectCard>;
  let language: Language;
  let element: HTMLElement;

  function setProject(project: Project): void {
    fixture.componentRef.setInput('project', project);

    fixture.detectChanges();
  }

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [ProjectCard],
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(ProjectCard);

    component = fixture.componentInstance;

    setProject(PROJECTS[0]);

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

  it('should render the project title', () => {
    expect(element.querySelector('.project-title')?.textContent).toContain('Developer Portfolio');
  });

  it('should render the repository link', () => {
    const link = element.querySelector('.project-actions a');

    expect(link?.getAttribute('href')).toBe(PROJECTS[0].repositoryUrl);
  });

  it('should toggle project details', () => {
    const button = element.querySelector('.details-button') as HTMLButtonElement;

    const details = element.querySelector('.project-details') as HTMLElement;

    expect(details.hidden).toBe(true);

    button.click();
    fixture.detectChanges();

    expect(details.hidden).toBe(false);

    button.click();
    fixture.detectChanges();

    expect(details.hidden).toBe(true);
  });

  it('should translate the project description', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    expect(element.querySelector('.project-description')?.textContent).toContain(
      'Personal portfolio built with Angular',
    );
  });

  it('should translate the project status', () => {
    setProject({
      ...PROJECTS[0],
      status: 'En desarrollo',
    });

    expect(element.querySelector('.project-status')?.textContent).toContain('En desarrollo');

    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.project-status')?.textContent).toContain('In development');
  });

  it('should translate the details button', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    const button = element.querySelector('.details-button') as HTMLButtonElement;

    expect(button.textContent).toContain('View details');

    button.click();
    fixture.detectChanges();

    expect(button.textContent).toContain('Hide details');
  });

  it('should preserve open details when changing languages', () => {
    const button = element.querySelector('.details-button') as HTMLButtonElement;

    button.click();
    fixture.detectChanges();

    language.setLanguage('en');
    fixture.detectChanges();

    const details = element.querySelector('.project-details') as HTMLElement;

    expect(details.hidden).toBe(false);

    expect(details.textContent).toContain('Standalone component architecture');
  });

  it('should render the optimized WebP image', () => {
    const image = element.querySelector('.project-image');

    expect(image?.getAttribute('src')).toBe('images/projects/developer-portfolio.webp');
  });

  it('should display a fallback when an image fails', () => {
    const image = element.querySelector('.project-image') as HTMLImageElement;

    image.dispatchEvent(new Event('error'));

    fixture.detectChanges();

    expect(element.querySelector('.project-image')).toBeNull();

    expect(element.querySelector('.image-placeholder')).toBeTruthy();

    expect(element.querySelector('.image-placeholder')?.textContent).toContain(
      'Vista previa no disponible',
    );
  });

  it('should translate the image fallback', () => {
    const image = element.querySelector('.project-image') as HTMLImageElement;

    image.dispatchEvent(new Event('error'));

    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.image-placeholder')?.textContent).toContain(
      'Preview unavailable',
    );
  });

  it('should display a demo link when available', () => {
    setProject({
      ...PROJECTS[0],
      demoUrl: 'https://example.com/demo',
    });

    const link = element.querySelector('a[href="https://example.com/demo"]');

    expect(link).toBeTruthy();

    expect(link?.textContent).toContain('Demo');

    expect(link?.getAttribute('target')).toBe('_blank');

    expect(link?.getAttribute('rel')).toContain('noopener');
  });

  it('should not render a demo link when unavailable', () => {
    setProject({
      ...PROJECTS[0],
      demoUrl: undefined,
    });

    const links = element.querySelectorAll('.project-actions a');

    expect(links.length).toBe(1);

    expect(links[0].getAttribute('href')).toBe(PROJECTS[0].repositoryUrl);

    expect(element.querySelector('.project-actions a.btn-primary')).toBeNull();
  });

  it('should render the official live portfolio link', () => {
    const demoUrl = 'https://dilanc02.github.io/developer-portfolio/';

    const link = element.querySelector('.project-actions a.btn-primary');

    expect(PROJECTS[0].demoUrl).toBe(demoUrl);

    expect(link).toBeTruthy();

    expect(link?.getAttribute('href')).toBe(demoUrl);

    expect(link?.getAttribute('target')).toBe('_blank');

    expect(link?.getAttribute('rel')).toContain('noopener');

    expect(link?.getAttribute('rel')).toContain('noreferrer');
  });

  it('should hide the featured badge when disabled', () => {
    setProject({
      ...PROJECTS[0],
      featured: false,
    });

    expect(element.querySelector('.featured-badge')).toBeNull();
  });

  it('should display a completed project status', () => {
    setProject({
      ...PROJECTS[0],
      status: 'Completado',
    });

    const status = element.querySelector('.project-status');

    expect(status?.textContent).toContain('Completado');

    expect(status?.classList.contains('completed')).toBe(true);
  });

  it('should display a maintenance project status', () => {
    setProject({
      ...PROJECTS[0],
      status: 'En mantenimiento',
    });

    const status = element.querySelector('.project-status');

    expect(status?.textContent).toContain('En mantenimiento');
  });

  it('should translate the alternative image text', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.project-image')?.getAttribute('alt')).toBe(
      'Screenshot of the Developer Portfolio homepage',
    );
  });
  it('should display the official portfolio as completed', () => {
    setProject(PROJECTS[0]);

    expect(PROJECTS[0].status).toBe('Completado');

    expect(element.querySelector('.project-status')?.textContent).toContain('Completado');

    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.project-status')?.textContent).toContain('Completed');
  });
});
