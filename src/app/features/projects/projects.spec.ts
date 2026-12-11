import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { Projects } from './projects';
import { PROJECTS } from './data/projects.data';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects]
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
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

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render all available projects', () => {
    expect(
      element.querySelectorAll('app-project-card').length
    ).toBe(PROJECTS.length);
  });

  it('should filter frontend projects', () => {
    selectFilter('Frontend');

    const frontendProjects = PROJECTS.filter(
      project => project.category === 'Frontend'
    );

    expect(
      element.querySelectorAll('app-project-card').length
    ).toBe(frontendProjects.length);
  });

  it('should display an empty state for Backend', () => {
    selectFilter('Backend');

    expect(
      element.querySelectorAll('app-project-card').length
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
      element.querySelectorAll('app-project-card').length
    ).toBe(PROJECTS.length);

    expect(
      element.querySelector('.empty-state')
    ).toBeNull();
  });
});
