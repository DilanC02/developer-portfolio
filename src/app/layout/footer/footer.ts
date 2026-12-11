import {
  Component,
  inject
} from '@angular/core';

import {
  Language
} from '../../core/services/language';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  protected readonly i18n = inject(Language);

  protected readonly currentYear =
    new Date().getFullYear();
}
