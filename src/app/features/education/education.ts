import {
  Component,
  inject
} from '@angular/core';

import {
  Language
} from '../../core/services/language';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.scss'
})
export class Education {
  protected readonly i18n = inject(Language);

  protected readonly education = {
    institution: 'ESPAM MFL',

    fullName:
      'Escuela Superior Politécnica Agropecuaria de Manabí ' +
      'Manuel Félix López'
  };
}
