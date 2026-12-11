import {
  Injectable,
  inject,
  signal,
  PLATFORM_ID
} from '@angular/core';

import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

import {
  LanguageCode
} from '../i18n/language.model';

import {
  TRANSLATIONS,
  TranslationKey
} from '../i18n/translations';

@Injectable({
  providedIn: 'root'
})
export class Language {
  private readonly document = inject(DOCUMENT);

  private readonly platformId = inject(PLATFORM_ID);

  private readonly isBrowser =
    isPlatformBrowser(this.platformId);

  private readonly storageKey = 'portfolio-language';

  private readonly selectedLanguage =
    signal<LanguageCode>('es');

  readonly language =
    this.selectedLanguage.asReadonly();

  constructor() {
    if (this.isBrowser) {
      this.selectedLanguage.set(
        this.loadPreference()
      );
    }

    this.applyLanguage();
  }

  setLanguage(language: LanguageCode): void {
    this.selectedLanguage.set(language);

    this.applyLanguage();

    if (this.isBrowser) {
      this.savePreference(language);
    }
  }

  toggleLanguage(): void {
    this.setLanguage(
      this.language() === 'es'
        ? 'en'
        : 'es'
    );
  }

  t(key: TranslationKey): string {
    return TRANSLATIONS[this.language()][key];
  }

  private applyLanguage(): void {
    this.document.documentElement.lang =
      this.language();

    this.document.title = this.t('meta.title');

    const description = this.document.querySelector(
      'meta[name="description"]'
    );

    if (description) {
      description.setAttribute(
        'content',
        this.t('meta.description')
      );
    }
  }

  private loadPreference(): LanguageCode {
    try {
      const saved = localStorage.getItem(
        this.storageKey
      );

      if (saved === 'es' || saved === 'en') {
        return saved;
      }
    } catch {
      // Mantener idioma predeterminado.
    }

    return 'es';
  }

  private savePreference(language: LanguageCode): void {
    try {
      localStorage.setItem(
        this.storageKey,
        language
      );
    } catch {
      // Continuar sin almacenamiento.
    }
  }
}
