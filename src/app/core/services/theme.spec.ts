import { TestBed } from '@angular/core/testing';

import { vi } from 'vitest';

import { Theme } from './theme';

describe('Theme', () => {
  let service: Theme;

  const storageKey = 'portfolio-theme';

  function createSystemPreference(
    matches: boolean
  ) {
    const listeners =
      new Set<(event: MediaQueryListEvent) => void>();

    const mediaQuery = {
      matches,

      media: '(prefers-color-scheme: dark)',

      onchange: null,

      addEventListener: vi.fn(
        (
          type: string,
          listener: (event: MediaQueryListEvent) => void
        ) => {
          if (type === 'change') {
            listeners.add(listener);
          }
        }
      ),

      removeEventListener: vi.fn(
        (
          type: string,
          listener: (event: MediaQueryListEvent) => void
        ) => {
          if (type === 'change') {
            listeners.delete(listener);
          }
        }
      ),

      addListener: vi.fn(),

      removeListener: vi.fn(),

      dispatchEvent: vi.fn()
    };

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue(mediaQuery)
    );

    return {
      mediaQuery,

      changePreference(dark: boolean): void {
        mediaQuery.matches = dark;

        const event = new Event(
          'change'
        ) as MediaQueryListEvent;

        Object.defineProperty(event, 'matches', {
          value: dark
        });

        for (const listener of listeners) {
          listener(event);
        }
      }
    };
  }

  beforeEach(() => {
    localStorage.removeItem(storageKey);

    TestBed.configureTestingModule({});

    service = TestBed.inject(Theme);
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    vi.restoreAllMocks();
    vi.unstubAllGlobals();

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

    expect(
      service.resolvedTheme()
    ).toBe('light');
  });

  it('should enable dark mode', () => {
    service.setMode('light');
    service.setMode('dark');

    expect(
      service.resolvedTheme()
    ).toBe('dark');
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

    localStorage.setItem(
      storageKey,
      'light'
    );

    TestBed.configureTestingModule({});

    const restoredService =
      TestBed.inject(Theme);

    expect(
      restoredService.mode()
    ).toBe('light');
  });

  it('should ignore an invalid stored theme', () => {
    TestBed.resetTestingModule();

    localStorage.setItem(
      storageKey,
      'invalid'
    );

    TestBed.configureTestingModule({});

    const restoredService =
      TestBed.inject(Theme);

    expect(
      restoredService.mode()
    ).toBe('dark');
  });

  it('should use the light system preference', () => {
    TestBed.resetTestingModule();

    createSystemPreference(false);

    TestBed.configureTestingModule({});

    service = TestBed.inject(Theme);

    service.setMode('system');

    expect(
      service.resolvedTheme()
    ).toBe('light');
  });

  it('should use the dark system preference', () => {
    TestBed.resetTestingModule();

    createSystemPreference(true);

    TestBed.configureTestingModule({});

    service = TestBed.inject(Theme);

    service.setMode('system');

    expect(
      service.resolvedTheme()
    ).toBe('dark');
  });

  it('should react to system preference changes', () => {
    TestBed.resetTestingModule();

    const system =
      createSystemPreference(false);

    TestBed.configureTestingModule({});

    service = TestBed.inject(Theme);

    service.setMode('system');

    expect(
      service.resolvedTheme()
    ).toBe('light');

    system.changePreference(true);

    expect(
      service.resolvedTheme()
    ).toBe('dark');

    system.changePreference(false);

    expect(
      service.resolvedTheme()
    ).toBe('light');
  });

  it('should preserve manual mode after system changes', () => {
    TestBed.resetTestingModule();

    const system =
      createSystemPreference(false);

    TestBed.configureTestingModule({});

    service = TestBed.inject(Theme);

    service.setMode('light');

    system.changePreference(true);

    expect(service.mode()).toBe('light');

    expect(
      service.resolvedTheme()
    ).toBe('light');
  });

  it('should remove the system listener when destroyed', () => {
    TestBed.resetTestingModule();

    const system =
      createSystemPreference(true);

    TestBed.configureTestingModule({});

    service = TestBed.inject(Theme);

    expect(
      system.mediaQuery.addEventListener
    ).toHaveBeenCalled();

    TestBed.resetTestingModule();

    expect(
      system.mediaQuery.removeEventListener
    ).toHaveBeenCalled();
  });

  it('should update the document color scheme', () => {
    service.setMode('light');

    TestBed.tick();

    expect(
      document.documentElement.style.colorScheme
    ).toBe('light');

    service.setMode('dark');

    TestBed.tick();

    expect(
      document.documentElement.style.colorScheme
    ).toBe('dark');
  });

  it('should persist system mode', () => {
    service.setMode('system');

    TestBed.tick();

    expect(
      localStorage.getItem(storageKey)
    ).toBe('system');
  });
});
