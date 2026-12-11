import {
  TestBed
} from '@angular/core/testing';

import {
  vi
} from 'vitest';

import {
  Scroll,
  calculateScrollProgress
} from './scroll';

describe('Scroll', () => {
  let service: Scroll;

  beforeEach(() => {
    TestBed.configureTestingModule({});

    service = TestBed.inject(Scroll);
  });

  afterEach(() => {
    vi.restoreAllMocks();

    TestBed.resetTestingModule();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should use the home section initially', () => {
    expect(service.activeSection())
      .toBe('inicio');
  });

  it('should hide the back-to-top button initially', () => {
    expect(service.canGoToTop())
      .toBe(false);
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
});
