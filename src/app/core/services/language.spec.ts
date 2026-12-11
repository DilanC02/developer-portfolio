import { TestBed } from '@angular/core/testing';

import { Language } from './language';

import { SEO_ES, SEO_EN } from '../i18n/seo.translations';

describe('Language', () => {
  let service: Language;

  const storageKey = 'portfolio-language';

  beforeEach(() => {
    localStorage.removeItem(storageKey);

    TestBed.configureTestingModule({});

    service = TestBed.inject(Language);
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem(storageKey);

    document.documentElement.lang = 'es';
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should use Spanish by default', () => {
    expect(service.language()).toBe('es');
  });

  it('should enable English', () => {
    service.setLanguage('en');

    expect(service.language()).toBe('en');
  });

  it('should return Spanish translations', () => {
    expect(service.t('nav.home')).toBe('Inicio');
  });

  it('should return English translations', () => {
    service.setLanguage('en');

    expect(service.t('nav.home')).toBe('Home');
  });

  it('should toggle between languages', () => {
    service.toggleLanguage();

    expect(service.language()).toBe('en');

    service.toggleLanguage();

    expect(service.language()).toBe('es');
  });

  it('should update the document language', () => {
    service.setLanguage('en');

    expect(document.documentElement.lang).toBe('en');
  });

  it('should save the language preference', () => {
    service.setLanguage('en');

    expect(localStorage.getItem(storageKey)).toBe('en');
  });

  it('should restore a saved language', () => {
    TestBed.resetTestingModule();

    localStorage.setItem(storageKey, 'en');

    TestBed.configureTestingModule({});

    const restoredService = TestBed.inject(Language);

    expect(restoredService.language()).toBe('en');
  });

  it('should ignore invalid saved preferences', () => {
    TestBed.resetTestingModule();

    localStorage.setItem(storageKey, 'invalid');

    TestBed.configureTestingModule({});

    const restoredService = TestBed.inject(Language);

    expect(restoredService.language()).toBe('es');
  });

  it('should translate project labels', () => {
    service.setLanguage('en');

    expect(service.t('projects.title')).toBe('My projects');
  });

  it('should translate contact labels', () => {
    service.setLanguage('en');

    expect(service.t('form.name')).toBe('Full name');
  });

  it('should update the page metadata', () => {
    const originalTitle = document.title;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');

    const created = !meta;

    if (!meta) {
      meta = document.createElement('meta');

      meta.name = 'description';

      document.head.appendChild(meta);
    }

    const originalContent = meta.content;

    try {
      service.setLanguage('en');

      expect(meta.content).toBe(SEO_EN['meta.description']);

      expect(document.title).toBe(SEO_EN['meta.title']);

      service.setLanguage('es');

      expect(meta.content).toBe(SEO_ES['meta.description']);

      expect(document.title).toBe(SEO_ES['meta.title']);
    } finally {
      document.title = originalTitle;

      if (created) {
        meta.remove();
      } else {
        meta.content = originalContent;
      }
    }
  });

  it('should provide professional SEO metadata in Spanish', () => {
    service.setLanguage('es');

    expect(service.t('meta.title')).toBe('Dilan Calderón | Developer Portfolio');

    expect(service.t('meta.description')).toContain('ESPAM MFL');

    expect(service.t('meta.description')).toContain('pruebas automatizadas');
  });

  it('should provide professional SEO metadata in English', () => {
    service.setLanguage('en');

    expect(service.t('meta.title')).toBe('Dilan Calderón | Developer Portfolio');

    expect(service.t('meta.description')).toContain('ESPAM MFL');

    expect(service.t('meta.description')).toContain('automated testing');
  });

  it('should provide non-empty metadata in both languages', () => {
    for (const language of ['es', 'en'] as const) {
      service.setLanguage(language);

      expect(service.t('meta.title').trim().length).toBeGreaterThan(0);

      expect(service.t('meta.description').trim().length).toBeGreaterThan(0);
    }
  });

  it('should restore Spanish metadata after switching languages', () => {
    service.setLanguage('en');

    service.setLanguage('es');

    expect(service.t('meta.description')).toBe(SEO_ES['meta.description']);

    expect(document.documentElement.lang).toBe('es');

    expect(document.title).toBe(SEO_ES['meta.title']);
  });
});
