import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { Hero } from './hero';

import {
  Language
} from '../../core/services/language';

describe('Hero', () => {
  let fixture: ComponentFixture<Hero>;
  let component: Hero;
  let language: Language;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem(
      'portfolio-language'
    );

    await TestBed.configureTestingModule({
      imports: [Hero]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(Hero);

    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem(
      'portfolio-language'
    );

    document.documentElement.lang = 'es';
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the owner name', () => {
    expect(
      element.querySelector('h1')?.textContent
    ).toContain('Dilan Calderón');
  });

  it('should render Spanish by default', () => {
    expect(
      element.querySelector('.greeting')
        ?.textContent
    ).toContain('Hola, mi nombre es');
  });

  it('should translate the hero to English', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('.greeting')
        ?.textContent
    ).toContain('Hello, my name is');

    expect(
      element.querySelector('.role')
        ?.textContent
    ).toContain('Computer Science Student');
  });

  it('should restore Spanish translations', () => {
    language.setLanguage('en');
    language.setLanguage('es');

    fixture.detectChanges();

    expect(
      element.querySelector('.role')
        ?.textContent
    ).toContain('Estudiante de Computación');
  });
});
