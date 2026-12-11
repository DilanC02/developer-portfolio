import { TestBed } from '@angular/core/testing';

import { Theme } from './theme';

describe('Theme', () => {
  let service: Theme;

  const storageKey = 'portfolio-theme';

  beforeEach(() => {
    localStorage.removeItem(storageKey);

    TestBed.configureTestingModule({});

    service = TestBed.inject(Theme);
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem(storageKey);

    document.documentElement.removeAttribute(
      'data-theme'
    );

    document.documentElement.style.removeProperty(
      'color-scheme'
    );
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should use dark mode by default', () => {
    expect(service.mode()).toBe('dark');
  });

  it('should enable light mode', () => {
    service.setMode('light');

    expect(service.mode()).toBe('light');
    expect(service.resolvedTheme()).toBe('light');
  });

  it('should enable dark mode', () => {
    service.setMode('light');
    service.setMode('dark');

    expect(service.resolvedTheme()).toBe('dark');
  });

  it('should toggle between light and dark', () => {
    service.setMode('dark');

    service.toggleTheme();

    expect(service.mode()).toBe('light');

    service.toggleTheme();

    expect(service.mode()).toBe('dark');
  });

  it('should support system mode', () => {
    service.setMode('system');

    expect(service.mode()).toBe('system');

    expect(['light', 'dark']).toContain(
      service.resolvedTheme()
    );
  });

  it('should apply the theme to the document', () => {
    service.setMode('light');

    TestBed.tick();

    expect(
      document.documentElement.getAttribute(
        'data-theme'
      )
    ).toBe('light');
  });

  it('should save the theme preference', () => {
    service.setMode('light');

    TestBed.tick();

    expect(
      localStorage.getItem(storageKey)
    ).toBe('light');
  });

  it('should restore a saved preference', () => {
    TestBed.resetTestingModule();

    localStorage.setItem(storageKey, 'light');

    TestBed.configureTestingModule({});

    const restoredService = TestBed.inject(Theme);

    expect(restoredService.mode()).toBe('light');
  });
});
