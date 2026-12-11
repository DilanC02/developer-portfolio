import { ComponentFixture, TestBed } from '@angular/core/testing';

import { About } from './about';

describe('About', () => {
  let component: About;
  let fixture: ComponentFixture<About>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About]
    }).compileComponents();

    fixture = TestBed.createComponent(About);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the about section', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('#sobre-mi')).toBeTruthy();
  });

  it('should render the about heading', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h2')?.textContent)
      .toContain('Más allá del código');
  });

  it('should include the education component', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('app-education'))
      .toBeTruthy();
  });

  it('should include the skills component', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('app-skills'))
      .toBeTruthy();
  });

  it('should display the developer code', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('code')?.textContent)
      .toContain('Dilan Calderón');
  });
});
