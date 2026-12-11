export type LanguageCode = 'es' | 'en';

export interface LanguageOption {
  readonly code: LanguageCode;
  readonly label: string;
  readonly shortLabel: string;
}
