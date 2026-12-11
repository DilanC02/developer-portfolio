import {
  Injectable,
  inject,
  signal,
  computed,
  effect,
  DestroyRef,
  PLATFORM_ID
} from '@angular/core';

import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

export type ThemeMode =
  | 'light'
  | 'dark'
  | 'system';

export type ResolvedTheme =
  | 'light'
  | 'dark';

@Injectable({
  providedIn: 'root'
})
export class Theme {
  private readonly document = inject(DOCUMENT);

  private readonly platformId = inject(PLATFORM_ID);

  private readonly destroyRef = inject(DestroyRef);

  private readonly isBrowser =
    isPlatformBrowser(this.platformId);

  private readonly storageKey = 'portfolio-theme';

  private readonly systemDark = signal(true);

  private readonly selectedMode =
    signal<ThemeMode>('dark');

  readonly mode = this.selectedMode.asReadonly();

  readonly resolvedTheme = computed<ResolvedTheme>(() => {
    const mode = this.selectedMode();

    if (mode === 'system') {
      return this.systemDark() ? 'dark' : 'light';
    }

    return mode;
  });

  constructor() {
    if (this.isBrowser) {
      this.initializeTheme();
    }

    effect(() => {
      const theme = this.resolvedTheme();
      const mode = this.mode();

      if (!this.isBrowser) {
        return;
      }

      this.applyTheme(theme);
      this.savePreference(mode);
    });
  }

  setMode(mode: ThemeMode): void {
    this.selectedMode.set(mode);
  }

  toggleTheme(): void {
    this.setMode(
      this.resolvedTheme() === 'dark'
        ? 'light'
        : 'dark'
    );
  }

  private initializeTheme(): void {
    const savedTheme = this.loadPreference();

    this.selectedMode.set(savedTheme);

    if (typeof window.matchMedia === 'function') {
      const mediaQuery = window.matchMedia(
        '(prefers-color-scheme: dark)'
      );

      this.systemDark.set(mediaQuery.matches);

      const listener = (
        event: MediaQueryListEvent
      ): void => {
        this.systemDark.set(event.matches);
      };

      mediaQuery.addEventListener(
        'change',
        listener
      );

      this.destroyRef.onDestroy(() => {
        mediaQuery.removeEventListener(
          'change',
          listener
        );
      });
    }

    this.applyTheme(this.resolvedTheme());
  }

  private applyTheme(theme: ResolvedTheme): void {
    const root = this.document.documentElement;

    root.setAttribute('data-theme', theme);

    root.style.colorScheme = theme;

    const themeColor = this.document.querySelector(
      'meta[name="theme-color"]'
    );

    themeColor?.setAttribute(
      'content',
      theme === 'dark'
        ? '#080d17'
        : '#f8fafc'
    );
  }

  private loadPreference(): ThemeMode {
    try {
      const saved = localStorage.getItem(
        this.storageKey
      );

      if (
        saved === 'light' ||
        saved === 'dark' ||
        saved === 'system'
      ) {
        return saved;
      }
    } catch {
      // El almacenamiento puede estar restringido.
    }

    return 'dark';
  }

  private savePreference(mode: ThemeMode): void {
    try {
      localStorage.setItem(
        this.storageKey,
        mode
      );
    } catch {
      // La aplicación continúa funcionando.
    }
  }
}
