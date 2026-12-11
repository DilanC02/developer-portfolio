import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  LanguageToggle
} from './language-toggle';

import {
  Language
} from '../../../core/services/language';

describe('LanguageToggle', () => {
  let fixture: ComponentFixture<LanguageToggle>;
  let component: LanguageToggle;
  let service: Language;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem(
      'portfolio-language'
    );

    await TestBed.configureTestingModule({
      imports: [LanguageToggle]
    }).compileComponents();

    service = TestBed.inject(Language);

    fixture = TestBed.createComponent(
      LanguageToggle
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

  function clickLanguage(label: string): void {
    const button = element.querySelector(
      `button[aria-label="${label}"]`
    ) as HTMLButtonElement;

    button.click();

    fixture.detectChanges();
  }

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render two language options', () => {
    expect(
      element.querySelectorAll(
        '.language-button'
      ).length
    ).toBe(2);
  });

  it('should select English', () => {
    clickLanguage('English');

    expect(service.language()).toBe('en');
  });

  it('should select Spanish', () => {
    clickLanguage('English');
    clickLanguage('Español');

    expect(service.language()).toBe('es');
  });

  it('should mark the selected language', () => {
    clickLanguage('English');

    const selected = element.querySelector(
      '.language-button.active'
    );

    expect(
      selected?.getAttribute('aria-label')
    ).toBe('English');

    expect(
      selected?.getAttribute('aria-pressed')
    ).toBe('true');
  });
});
