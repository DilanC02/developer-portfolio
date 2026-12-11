import {
  Injectable,
  inject,
  signal,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender
} from '@angular/core';

import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

export type SectionId =
  | 'inicio'
  | 'sobre-mi'
  | 'habilidades'
  | 'educacion'
  | 'proyectos'
  | 'contacto';

export function calculateScrollProgress(
  position: number,
  totalDistance: number
): number {
  if (totalDistance <= 0) {
    return 0;
  }

  return Math.min(
    100,
    Math.max(0, (position / totalDistance) * 100)
  );
}

@Injectable({
  providedIn: 'root'
})
export class Scroll {
  private readonly document = inject(DOCUMENT);

  private readonly platformId = inject(PLATFORM_ID);

  private readonly destroyRef = inject(DestroyRef);

  private readonly isBrowser =
    isPlatformBrowser(this.platformId);

  private readonly sectionIds: readonly SectionId[] = [
    'inicio',
    'sobre-mi',
    'educacion',
    'habilidades',
    'proyectos',
    'contacto'
  ];

  private readonly currentSection =
    signal<SectionId>('inicio');

  private readonly currentProgress = signal(0);

  private readonly showBackToTop = signal(false);

  readonly activeSection =
    this.currentSection.asReadonly();

  readonly progress =
    this.currentProgress.asReadonly();

  readonly canGoToTop =
    this.showBackToTop.asReadonly();

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    const browser = this.document.defaultView;

    if (!browser) {
      return;
    }

    const listener = (): void => {
      this.refresh();
    };

    browser.addEventListener(
      'scroll',
      listener,
      { passive: true }
    );

    browser.addEventListener(
      'resize',
      listener
    );

    afterNextRender(() => {
      this.refresh();
    });

    this.destroyRef.onDestroy(() => {
      browser.removeEventListener(
        'scroll',
        listener
      );

      browser.removeEventListener(
        'resize',
        listener
      );
    });
  }

  refresh(): void {
    if (!this.isBrowser) {
      return;
    }

    const browser = this.document.defaultView;

    if (!browser) {
      return;
    }

    const root = this.document.documentElement;

    const position = Math.max(
      0,
      browser.scrollY
    );

    const totalDistance = Math.max(
      0,
      root.scrollHeight - browser.innerHeight
    );

    this.currentProgress.set(
      calculateScrollProgress(
        position,
        totalDistance
      )
    );

    this.showBackToTop.set(
      position > 400
    );

    this.detectActiveSection(
      position,
      totalDistance
    );
  }

  private detectActiveSection(
    position: number,
    totalDistance: number
  ): void {
    if (position <= 10) {
      this.currentSection.set('inicio');

      return;
    }

    if (
      totalDistance > 0 &&
      position >= totalDistance - 5
    ) {
      this.currentSection.set('contacto');

      return;
    }

    const header =
      this.document.querySelector('app-header');

    const headerHeight =
      header?.getBoundingClientRect().height ?? 76;

    const threshold = headerHeight + 80;

    let active: SectionId = 'inicio';

    let closestTop = -Infinity;

    for (const id of this.sectionIds) {
      const section =
        this.document.getElementById(id);

      if (!section) {
        continue;
      }

      const top =
        section.getBoundingClientRect().top;

      if (
        top <= threshold &&
        top > closestTop
      ) {
        closestTop = top;
        active = id;
      }
    }

    this.currentSection.set(active);
  }

  scrollToTop(): void {
    if (!this.isBrowser) {
      return;
    }

    const browser = this.document.defaultView;

    if (!browser) {
      return;
    }

    const reducedMotion =
      typeof browser.matchMedia === 'function' &&
      browser.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    browser.scrollTo({
      top: 0,
      behavior: reducedMotion
        ? 'auto'
        : 'smooth'
    });
  }
}
