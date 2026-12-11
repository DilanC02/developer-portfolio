import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { ProjectCard } from './project-card';
import { PROJECTS } from '../../data/projects.data';

describe('ProjectCard', () => {
  let component: ProjectCard;
  let fixture: ComponentFixture<ProjectCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard]
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput(
      'project',
      PROJECTS[0]
    );

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the project title', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(
      element.querySelector('.project-title')?.textContent
    ).toContain('Developer Portfolio');
  });

  it('should render the repository link', () => {
    const element: HTMLElement = fixture.nativeElement;

    const link = element.querySelector(
      '.project-actions a'
    );

    expect(link?.getAttribute('href')).toBe(
      PROJECTS[0].repositoryUrl
    );
  });

  it('should toggle project details', () => {
    const element: HTMLElement = fixture.nativeElement;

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
});
