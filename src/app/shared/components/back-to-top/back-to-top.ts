import {
  Component,
  inject
} from '@angular/core';

import {
  Scroll
} from '../../../core/services/scroll';

import {
  Language
} from '../../../core/services/language';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [],
  templateUrl: './back-to-top.html',
  styleUrl: './back-to-top.scss'
})
export class BackToTop {
  protected readonly scroll = inject(Scroll);

  protected readonly i18n = inject(Language);

  protected goToTop(): void {
    this.scroll.scrollToTop();
  }
}
