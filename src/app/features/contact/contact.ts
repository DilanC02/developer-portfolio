import { Component } from '@angular/core';

import { ContactForm } from './components/contact-form/contact-form';

import { CONTACT_PROFILE } from './data/contact.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ContactForm],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  protected readonly profile = CONTACT_PROFILE;
}
