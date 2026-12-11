import {
  Component,
  signal
} from '@angular/core';

import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { vi } from 'vitest';

import { Reveal } from './reveal';

@Component({
  standalone: true,
  imports: [Reveal],
  template: `
    <div
      appReveal="up"
      [revealDelay]="delay()"
      class="test-element"
    >
      Test content
    </div>
  `
})
class TestHost {
  readonly delay = signal(100);
}

describe('Reveal', () => {
  let fixture: ComponentFixture<TestHost>;

  let callback: IntersectionObserverCallback;

  let target: HTMLElement;

  let observer: IntersectionObserver;

  const observe = vi.fn();

  const disconnect = vi.fn();

  function createFixture(): void {
    fixture = TestBed.createComponent(TestHost);

    fixture.detectChanges();

    target = fixture.nativeElement.querySelector(
      '.test-element'
    );
  }

  function simulateIntersection(
  isIntersecting: boolean
): void {
  const rect = target.getBoundingClientRect();

  const entry: IntersectionObserverEntry = {
    isIntersecting,
    target,
    boundingClientRect: rect,
    intersectionRatio: isIntersecting ? 1 : 0,
    intersectionRect: isIntersecting
      ? rect
      : new DOMRect(),
    rootBounds: null,
    time: performance.now()
  };

  callback([entry], observer);
}

  beforeEach(() => {
    observe.mockClear();

    disconnect.mockClear();

    class ObserverMock {
      constructor(
        handler: IntersectionObserverCallback
      ) {
        callback = handler;

        observer =
          this as unknown as IntersectionObserver;
      }

      observe = observe;

      disconnect = disconnect;

      unobserve = vi.fn();
    }

    vi.stubGlobal(
      'IntersectionObserver',
      ObserverMock
    );

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false
      })
    );

    TestBed.configureTestingModule({
      imports: [TestHost]
    });
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    vi.unstubAllGlobals();

    vi.restoreAllMocks();
  });

  it('should create the directive', () => {
    createFixture();

    expect(target).toBeTruthy();

    expect(observe).toHaveBeenCalledWith(
      target
    );
  });

  it('should keep content available before intersection', () => {
    createFixture();

    expect(target.textContent)
      .toContain('Test content');

    expect(
      target.classList.contains('reveal-animated')
    ).toBe(false);
  });

  it('should animate when the element enters the viewport', () => {
    createFixture();

    simulateIntersection(true);

    expect(
      target.classList.contains('reveal-animated')
    ).toBe(true);

    expect(
      target.classList.contains('reveal-up')
    ).toBe(true);
  });

  it('should not animate outside the viewport', () => {
    createFixture();

    simulateIntersection(false);

    expect(
      target.classList.contains('reveal-animated')
    ).toBe(false);
  });

  it('should apply the configured delay', () => {
    createFixture();

    simulateIntersection(true);

    expect(
      target.style.getPropertyValue(
        '--reveal-delay'
      )
    ).toBe('100ms');
  });

  it('should limit excessive animation delays', () => {
    createFixture();

    fixture.componentInstance.delay.set(900);

    fixture.detectChanges();

    simulateIntersection(true);

    expect(
      target.style.getPropertyValue(
        '--reveal-delay'
      )
    ).toBe('500ms');
  });

  it('should disconnect after animation', () => {
    createFixture();

    simulateIntersection(true);

    expect(disconnect).toHaveBeenCalled();
  });

  it('should disconnect when destroyed', () => {
    createFixture();

    fixture.destroy();

    expect(disconnect).toHaveBeenCalled();
  });

  it('should respect reduced motion preferences', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: true
      })
    );

    createFixture();

    expect(observe).not.toHaveBeenCalled();

    expect(
      target.classList.contains('reveal-animated')
    ).toBe(false);
  });

  it('should work without IntersectionObserver', () => {
    vi.stubGlobal(
      'IntersectionObserver',
      undefined
    );

    createFixture();

    expect(target.textContent)
      .toContain('Test content');

    expect(observe).not.toHaveBeenCalled();
  });
});
