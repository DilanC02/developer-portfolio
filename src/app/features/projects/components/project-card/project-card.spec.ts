import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { ProjectCard } from './project-card';
import { PROJECTS } from '../../data/projects.data';

import {
  Language
} from '../../../../core/services/language';

describe('ProjectCard', () => {
  let component: ProjectCard;
  let fixture: ComponentFixture<ProjectCard>;
  let language: Language;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [ProjectCard]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(ProjectCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput(
      'project',
      PROJECTS[0]
    );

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

  it('should render the project title', () => {
    expect(
      element.querySelector('.project-title')?.textContent
    ).toContain('Developer Portfolio');
  });

  it('should render the repository link', () => {
    const link = element.querySelector(
      '.project-actions a'
    );

    expect(link?.getAttribute('href')).toBe(
      PROJECTS[0].repositoryUrl
    );
  });

  it('should toggle project details', () => {
    const button = element.querySelector(
      '.details-button'
    ) as HTMLButtonElement;

    const details = element.querySelector(
      '.project-details'
    ) as HTMLElement;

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

    expect(
      element.querySelector('.project-description')
        ?.textContent
    ).toContain('Personal portfolio built with Angular');
  });

  it('should translate the project status', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    expect(
      element.querySelector('.project-status')?.textContent
    ).toContain('In development');
  });

  it('should translate the details button', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    const button = element.querySelector(
      '.details-button'
    ) as HTMLButtonElement;

    expect(button.textContent).toContain('View details');

    button.click();
    fixture.detectChanges();

    expect(button.textContent).toContain('Hide details');
  });

  it('should preserve open details when changing languages', () => {
    const button = element.querySelector(
      '.details-button'
    ) as HTMLButtonElement;

    button.click();
    fixture.detectChanges();

    language.setLanguage('en');
    fixture.detectChanges();

    const details = element.querySelector(
      '.project-details'
    ) as HTMLElement;

    expect(details.hidden).toBe(false);

    expect(details.textContent)
      .toContain('Standalone component architecture');
  });
});
