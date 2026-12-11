import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { Education } from './education';

import {
  Language
} from '../../core/services/language';

describe('Education', () => {
  let component: Education;
  let fixture: ComponentFixture<Education>;
  let language: Language;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [Education]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(Education);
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

  it('should render the degree', () => {
    expect(
      element.querySelector('.degree')?.textContent
    ).toContain('Computación');
  });

  it('should render the institution', () => {
    expect(
      element.querySelector('.institution')?.textContent
    ).toContain('ESPAM MFL');
  });

  it('should display the education status', () => {
    expect(
      element.querySelector('.education-status')?.textContent
    ).toContain('En curso');
  });

  it('should translate the degree to English', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('.degree')?.textContent
    ).toContain('Computer Science');
  });

  it('should translate the education status', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('.education-status')?.textContent
    ).toContain('In progress');
  });

  it('should preserve the institution name', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('.institution')?.textContent
    ).toContain('ESPAM MFL');
  });
});
