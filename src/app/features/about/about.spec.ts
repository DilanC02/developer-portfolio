import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { About } from './about';

import {
  Language
} from '../../core/services/language';

describe('About', () => {
  let component: About;
  let fixture: ComponentFixture<About>;
  let language: Language;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [About]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(About);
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

  it('should render the about section', () => {
    expect(
      element.querySelector('#sobre-mi')
    ).toBeTruthy();
  });

  it('should render the about heading', () => {
    expect(
      element.querySelector('h2')?.textContent
    ).toContain('Más allá del código');
  });

  it('should include the education component', () => {
    expect(
      element.querySelector('app-education')
    ).toBeTruthy();
  });

  it('should include the skills component', () => {
    expect(
      element.querySelector('app-skills')
    ).toBeTruthy();
  });

  it('should display the developer code', () => {
    expect(
      element.querySelector('code')?.textContent
    ).toContain('Dilan Calderón');
  });

  it('should translate the heading to English', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('h2')?.textContent
    ).toContain('Beyond the code');
  });

  it('should translate personal values', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('.values-list')?.textContent
    ).toContain('Curiosity');

    expect(
      element.querySelector('.values-list')?.textContent
    ).toContain('Discipline');
  });

  it('should translate nested components', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('app-education h3')?.textContent
    ).toContain('Education');

    expect(
      element.querySelector('app-skills h3')?.textContent
    ).toContain('Tech stack');
  });
});
