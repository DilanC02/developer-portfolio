import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { signal } from '@angular/core';

import { Header } from './header';

import {
  Language
} from '../../core/services/language';

import {
  Scroll,
  SectionId
} from '../../core/services/scroll';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let element: HTMLElement;
  let language: Language;

  const activeSection = signal<SectionId>('inicio');

  const progress = signal(0);

  const scrollMock = {
    activeSection: activeSection.asReadonly(),
    progress: progress.asReadonly()
  };

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');
    localStorage.removeItem('portfolio-theme');

    activeSection.set('inicio');
    progress.set(0);

    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        {
          provide: Scroll,
          useValue: scrollMock
        }
      ]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(Header);

    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem('portfolio-language');
    localStorage.removeItem('portfolio-theme');

    document.documentElement.lang = 'es';

    document.documentElement.removeAttribute(
      'data-theme'
    );

    document.documentElement.style.removeProperty(
      'color-scheme'
    );
  });

  function getMenuButton(): HTMLButtonElement {
    const button = element.querySelector<HTMLButtonElement>(
      'button[aria-expanded]'
    );

    if (!button) {
      throw new Error('Menu button not found');
    }

    return button;
  }

  function getNavigationLink(
    section: SectionId
  ): HTMLAnchorElement {
    const link = element.querySelector<HTMLAnchorElement>(
      `a[href="#${section}"]`
    );

    if (!link) {
      throw new Error(
        `Navigation link not found: ${section}`
      );
    }

    return link;
  }

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render all navigation links', () => {
    const sections: SectionId[] = [
      'inicio',
      'sobre-mi',
      'habilidades',
      'educacion',
      'proyectos',
      'contacto'
    ];

    for (const section of sections) {
      expect(
        getNavigationLink(section)
      ).toBeTruthy();
    }
  });

  it('should include the theme selector', () => {
    expect(
      element.querySelector('app-theme-toggle')
    ).toBeTruthy();
  });

  it('should include the language selector', () => {
    expect(
      element.querySelector('app-language-toggle')
    ).toBeTruthy();
  });

  it('should keep the mobile menu closed initially', () => {
    expect(
      getMenuButton().getAttribute('aria-expanded')
    ).toBe('false');
  });

  it('should open the mobile menu', () => {
    const button = getMenuButton();

    button.click();

    fixture.detectChanges();

    expect(
      button.getAttribute('aria-expanded')
    ).toBe('true');
  });

  it('should close the mobile menu', () => {
    const button = getMenuButton();

    button.click();
    fixture.detectChanges();

    button.click();
    fixture.detectChanges();

    expect(
      button.getAttribute('aria-expanded')
    ).toBe('false');
  });

  it('should close the menu after selecting a section', () => {
    const button = getMenuButton();

    button.click();

    fixture.detectChanges();

    const link = getNavigationLink('proyectos');

    link.addEventListener(
      'click',
      event => event.preventDefault(),
      { once: true }
    );

    link.click();

    fixture.detectChanges();

    expect(
      button.getAttribute('aria-expanded')
    ).toBe('false');
  });

  it('should highlight the active section', () => {
    activeSection.set('proyectos');

    fixture.detectChanges();

    const link = getNavigationLink('proyectos');

    expect(
      link.classList.contains('active')
    ).toBe(true);

    expect(
      link.getAttribute('aria-current')
    ).toBe('location');
  });

  it('should remove the previous active section', () => {
    activeSection.set('proyectos');
    fixture.detectChanges();

    activeSection.set('contacto');
    fixture.detectChanges();

    expect(
      getNavigationLink('proyectos')
        .classList.contains('active')
    ).toBe(false);

    expect(
      getNavigationLink('contacto')
        .classList.contains('active')
    ).toBe(true);
  });

  it('should update the reading progress', () => {
    progress.set(65);

    fixture.detectChanges();

    const bar = element.querySelector<HTMLElement>(
      '.scroll-progress-bar'
    );

    expect(bar?.style.width).toBe('65%');
  });

  it('should translate the navigation links', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      getNavigationLink('proyectos').textContent
    ).toContain('Projects');

    expect(
      getNavigationLink('contacto').textContent
    ).toContain('Contact');
  });

  it('should translate the mobile menu label', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    const button = getMenuButton();

    expect(
      button.getAttribute('aria-label')
    ).toBe('Open menu');

    button.click();

    fixture.detectChanges();

    expect(
      button.getAttribute('aria-label')
    ).toBe('Close menu');
  });
});
