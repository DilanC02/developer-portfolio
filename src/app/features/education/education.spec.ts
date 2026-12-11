import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Education } from './education';

describe('Education', () => {
  let component: Education;
  let fixture: ComponentFixture<Education>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Education]
    }).compileComponents();

    fixture = TestBed.createComponent(Education);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the degree', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('.degree')?.textContent)
      .toContain('Computación');
  });

  it('should render the institution', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('.institution')?.textContent)
      .toContain('ESPAM MFL');
  });

  it('should display the education status', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('.education-status')?.textContent)
      .toContain('En curso');
  });
});
