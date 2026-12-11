import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hero } from './hero';

import { Language } from '../../core/services/language';

describe('Hero', () => {
  let fixture: ComponentFixture<Hero>;
  let component: Hero;
  let language: Language;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [Hero],
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(Hero);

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

  it('should render the owner name', () => {
    expect(element.querySelector('h1')?.textContent).toContain('Dilan Calderón');
  });

  it('should render Spanish by default', () => {
    expect(element.querySelector('.greeting')?.textContent).toContain('Hola, mi nombre es');
  });

  it('should translate the hero to English', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.greeting')?.textContent).toContain('Hello, my name is');

    expect(element.querySelector('.role')?.textContent).toContain('Aspiring Software Developer');
  });

  it('should restore Spanish translations', () => {
    language.setLanguage('en');

    language.setLanguage('es');

    fixture.detectChanges();

    expect(element.querySelector('.role')?.textContent).toContain(
      'Desarrollador de software en formación',
    );
  });

  it('should display professional availability', () => {
    expect(element.querySelector('.status')?.textContent).toContain(
      'Abierto a oportunidades profesionales',
    );
  });

  it('should describe the academic background and development practices', () => {
    const description = element.querySelector('.description')?.textContent;

    expect(description).toContain('ESPAM MFL');

    expect(description).toContain('pruebas automatizadas');

    expect(description).toContain('control de versiones');
  });

  it('should translate the professional availability', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.status')?.textContent).toContain(
      'Open to professional opportunities',
    );
  });

  it('should preserve the official GitHub link', () => {
    const link = element.querySelector('a[href="https://github.com/DilanC02"]');

    expect(link).toBeTruthy();

    expect(link?.getAttribute('target')).toBe('_blank');

    expect(link?.getAttribute('rel')).toContain('noopener');
  });
});
