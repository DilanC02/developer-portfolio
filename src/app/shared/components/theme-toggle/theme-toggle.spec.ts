import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { ThemeToggle } from './theme-toggle';

import {
  Theme
} from '../../../core/services/theme';

describe('ThemeToggle', () => {
  let component: ThemeToggle;
  let fixture: ComponentFixture<ThemeToggle>;
  let service: Theme;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-theme');

    // Nueva instrucción
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [ThemeToggle]
    }).compileComponents();

    service = TestBed.inject(Theme);

    fixture = TestBed.createComponent(ThemeToggle);

    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem('portfolio-theme');
    localStorage.removeItem('portfolio-language');

    document.documentElement.removeAttribute(
      'data-theme'
    );

    document.documentElement.style.removeProperty(
      'color-scheme'
    );

    document.documentElement.lang = 'es';
  });

  function clickTheme(label: string): void {
    const button = element.querySelector(
      `button[aria-label="${label}"]`
    ) as HTMLButtonElement;

    button.click();

    fixture.detectChanges();
  }

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render three theme options', () => {
    expect(
      element.querySelectorAll('.theme-button').length
    ).toBe(3);
  });

  it('should select light mode', () => {
    clickTheme('Modo claro');

    expect(service.mode()).toBe('light');
  });

  it('should select dark mode', () => {
    clickTheme('Modo oscuro');

    expect(service.mode()).toBe('dark');
  });

  it('should select system mode', () => {
    clickTheme('Tema del sistema');

    expect(service.mode()).toBe('system');
  });

  it('should mark the selected option', () => {
    clickTheme('Modo claro');

    const selected = element.querySelector(
      '.theme-button.active'
    );

    expect(
      selected?.getAttribute('aria-label')
    ).toBe('Modo claro');

    expect(
      selected?.getAttribute('aria-pressed')
    ).toBe('true');
  });
});
