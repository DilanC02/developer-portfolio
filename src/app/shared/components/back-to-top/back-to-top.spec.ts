import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  signal
} from '@angular/core';

import {
  vi
} from 'vitest';

import {
  BackToTop
} from './back-to-top';

import {
  Scroll
} from '../../../core/services/scroll';

import {
  Language
} from '../../../core/services/language';

describe('BackToTop', () => {
  let fixture: ComponentFixture<BackToTop>;

  let component: BackToTop;

  let element: HTMLElement;

  let language: Language;

  const visible = signal(false);

  const scrollMock = {
    canGoToTop: visible.asReadonly(),
    scrollToTop: vi.fn()
  };

  beforeEach(async () => {
    localStorage.removeItem(
      'portfolio-language'
    );

    visible.set(false);

    scrollMock.scrollToTop.mockClear();

    await TestBed.configureTestingModule({
      imports: [BackToTop],
      providers: [
        {
          provide: Scroll,
          useValue: scrollMock
        }
      ]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(
      BackToTop
    );

    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem(
      'portfolio-language'
    );

    document.documentElement.lang = 'es';
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should hide the button initially', () => {
    expect(
      element.querySelector('button')
    ).toBeNull();
  });

  it('should display the button when enabled', () => {
    visible.set(true);

    fixture.detectChanges();

    expect(
      element.querySelector('.back-to-top')
    ).toBeTruthy();
  });

  it('should invoke the scroll service on click', () => {
    visible.set(true);

    fixture.detectChanges();

    const button = element.querySelector(
      '.back-to-top'
    ) as HTMLButtonElement;

    button.click();

    expect(
      scrollMock.scrollToTop
    ).toHaveBeenCalledTimes(1);
  });

  it('should translate the accessible label', () => {
    visible.set(true);

    language.setLanguage('en');

    fixture.detectChanges();

    expect(
      element.querySelector('button')
        ?.getAttribute('aria-label')
    ).toBe('Back to top');
  });
});
