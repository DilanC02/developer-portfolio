import {
  Directive,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  PLATFORM_ID,
  inject,
  input
} from '@angular/core';

import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

export type RevealAnimation =
  | 'up'
  | 'left'
  | 'right'
  | 'scale';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class Reveal implements AfterViewInit, OnDestroy {
  private readonly element =
    inject(ElementRef<HTMLElement>);

  private readonly document = inject(DOCUMENT);

  private readonly platformId = inject(PLATFORM_ID);

  private observer: IntersectionObserver | null = null;

  readonly appReveal = input<RevealAnimation>('up');

  readonly revealDelay = input<number>(0);

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const browser = this.document.defaultView;

    const reducedMotion =
      browser?.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      )?.matches ?? false;

    if (
      reducedMotion ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const target = this.element.nativeElement;

    this.observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          this.animate();

          this.observer?.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px'
      }
    );

    this.observer.observe(target);
  }

  private animate(): void {
    const target = this.element.nativeElement;

    if (target.classList.contains('reveal-animated')) {
      return;
    }

    const delay = Math.min(
      500,
      Math.max(0, this.revealDelay())
    );

    target.style.setProperty(
      '--reveal-delay',
      `${delay}ms`
    );

    target.classList.add(
      'reveal-animated',
      `reveal-${this.appReveal()}`
    );
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();

    this.observer = null;
  }
}
