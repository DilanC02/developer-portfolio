import {
  Component,
  inject
} from '@angular/core';

import {
  Theme,
  ThemeMode
} from '../../../core/services/theme';

import {
  Language
} from '../../../core/services/language';

import {
  TranslationKey
} from '../../../core/i18n/translations';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [],
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.scss'
})
export class ThemeToggle {
  protected readonly theme = inject(Theme);

  protected readonly i18n = inject(Language);

  protected readonly options: readonly {
    value: ThemeMode;
    label: TranslationKey;
  }[] = [
    {
      value: 'light',
      label: 'theme.light'
    },
    {
      value: 'dark',
      label: 'theme.dark'
    },
    {
      value: 'system',
      label: 'theme.system'
    }
  ];

  protected selectTheme(mode: ThemeMode): void {
    this.theme.setMode(mode);
  }
}
