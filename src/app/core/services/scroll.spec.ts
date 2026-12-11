import {
  TestBed
} from '@angular/core/testing';

import { vi } from 'vitest';

import {
  Scroll,
  calculateScrollProgress
} from './scroll';

describe('Scroll', () => {
  let service: Scroll;

  const sections: HTMLElement[] = [];

  function simulateScroll(
    position: number,
    documentHeight = 2000,
    viewportHeight = 800
  ): void {
    vi.spyOn(
      window,
      'scrollY',
      'get'
    ).mockReturnValue(position);

    vi.spyOn(
      window,
      'innerHeight',
      'get'
    ).mockReturnValue(viewportHeight);

    vi.spyOn(
      document.documentElement,
      'scrollHeight',
      'get'
    ).mockReturnValue(documentHeight);

    service.refresh();
  }

  function createSection(
    id: string,
    top: number
  ): HTMLElement {
    const section = document.createElement(
      'section'
    );

    section.id = id;

    document.body.appendChild(section);

    sections.push(section);

    vi.spyOn(
      section,
      'getBoundingClientRect'
    ).mockReturnValue(
      new DOMRect(0, top, 500, 400)
    );

    return section;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({});

    service = TestBed.inject(Scroll);
  });

  afterEach(() => {
  TestBed.resetTestingModule();

  for (const section of sections) {
    section.remove();
  }

  sections.length = 0;

  vi.restoreAllMocks();

  vi.unstubAllGlobals();
});

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should use the home section initially', () => {
    expect(
      service.activeSection()
    ).toBe('inicio');
  });

  it('should hide the back-to-top button initially', () => {
    expect(
      service.canGoToTop()
    ).toBe(false);
  });

  it('should calculate the scroll percentage', () => {
    expect(
      calculateScrollProgress(500, 1000)
    ).toBe(50);
  });

  it('should keep progress within valid limits', () => {
    expect(
      calculateScrollProgress(-50, 1000)
    ).toBe(0);

    expect(
      calculateScrollProgress(1200, 1000)
    ).toBe(100);

    expect(
      calculateScrollProgress(0, 0)
    ).toBe(0);
  });

  it('should scroll back to the top', () => {
    const scrollSpy = vi
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => {});

    service.scrollToTop();

    expect(scrollSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        top: 0
      })
    );
  });

  it('should show zero progress at the top', () => {
    simulateScroll(0);

    expect(service.progress()).toBe(0);
  });

  it('should update progress when scrolling', () => {
    simulateScroll(600, 2000, 800);

    expect(service.progress()).toBe(50);
  });

  it('should reach full progress at the bottom', () => {
    simulateScroll(1200, 2000, 800);

    expect(service.progress()).toBe(100);
  });

  it('should handle a document without scrolling', () => {
    simulateScroll(0, 800, 800);

    expect(service.progress()).toBe(0);
  });

  it('should show the back-to-top button after 400px', () => {
    simulateScroll(401);

    expect(service.canGoToTop()).toBe(true);
  });

  it('should hide the back-to-top button at 400px', () => {
    simulateScroll(400);

    expect(service.canGoToTop()).toBe(false);
  });

  it('should hide the button when returning to the top', () => {
    simulateScroll(600);

    expect(service.canGoToTop()).toBe(true);

    simulateScroll(0);

    expect(service.canGoToTop()).toBe(false);
  });

  it('should detect the about section', () => {
    createSection('inicio', -500);

    createSection('sobre-mi', 50);

    createSection('proyectos', 500);

    simulateScroll(500);

    expect(
      service.activeSection()
    ).toBe('sobre-mi');
  });

  it('should detect the projects section', () => {
    createSection('inicio', -800);

    createSection('sobre-mi', -400);

    createSection('proyectos', 50);

    createSection('contacto', 600);

    simulateScroll(800);

    expect(
      service.activeSection()
    ).toBe('proyectos');
  });

  it('should activate contact at the bottom', () => {
    simulateScroll(1200, 2000, 800);

    expect(
      service.activeSection()
    ).toBe('contacto');
  });

  it('should activate home when returning to the top', () => {
    simulateScroll(1200);

    expect(
      service.activeSection()
    ).toBe('contacto');

    simulateScroll(0);

    expect(
      service.activeSection()
    ).toBe('inicio');
  });

  it('should update progress on scroll events', () => {
    simulateScroll(300);

    vi.spyOn(
      window,
      'scrollY',
      'get'
    ).mockReturnValue(600);

    window.dispatchEvent(
      new Event('scroll')
    );

    expect(service.progress()).toBe(50);
  });

  it('should update progress on resize events', () => {
    simulateScroll(600, 2000, 800);

    vi.spyOn(
      window,
      'innerHeight',
      'get'
    ).mockReturnValue(1000);

    window.dispatchEvent(
      new Event('resize')
    );

    expect(service.progress()).toBe(60);
  });

 it('should use smooth scrolling by default', () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockReturnValue({
      matches: false
    })
  );

  const scrollSpy = vi
    .spyOn(window, 'scrollTo')
    .mockImplementation(() => {});

  service.scrollToTop();

  expect(scrollSpy).toHaveBeenCalledWith({
    top: 0,
    behavior: 'smooth'
  });
});

  it('should respect reduced motion preferences', () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockReturnValue({
      matches: true
    })
  );

  const scrollSpy = vi
    .spyOn(window, 'scrollTo')
    .mockImplementation(() => {});

  service.scrollToTop();

  expect(scrollSpy).toHaveBeenCalledWith({
    top: 0,
    behavior: 'auto'
  });
});
});
