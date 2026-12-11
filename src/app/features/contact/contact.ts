import {
  Component,
  inject
} from '@angular/core';

import {
  ContactForm
} from './components/contact-form/contact-form';

import {
  CONTACT_PROFILE
} from './data/contact.data';

import {
  Language
} from '../../core/services/language';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ContactForm],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  protected readonly i18n = inject(Language);

  protected readonly profile = CONTACT_PROFILE;
}
