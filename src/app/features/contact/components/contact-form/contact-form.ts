import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';

import { CONTACT_PROFILE } from '../../data/contact.data';
import { ContactMessage } from '../../models/contact.model';

import {
  Language
} from '../../../../core/services/language';

import {
  TranslationKey
} from '../../../../core/i18n/translations';

function trimmedMinLength(minimum: number) {
  return (
    control: AbstractControl
  ): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();

    return value.length >= minimum
      ? null
      : { trimmedMinLength: true };
  };
}

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss'
})
export class ContactForm {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly i18n = inject(Language);

  protected readonly profile = CONTACT_PROFILE;

  private readonly feedbackKey =
    signal<TranslationKey | null>(null);

  private readonly submittedData =
    signal<ContactMessage | null>(null);

  protected readonly feedback = computed(() => {
    const key = this.feedbackKey();

    return key ? this.i18n.t(key) : '';
  });

  protected readonly preparedMessage = computed(() => {
    const data = this.submittedData();

    if (!data) {
      return '';
    }

    return [
      `${this.i18n.t('form.subject')}: ${data.subject}`,
      '',
      this.createMessageBody(data)
    ].join('\n');
  });

  protected readonly contactForm = this.fb.group({
    name: [
      '',
      [
        Validators.required,
        trimmedMinLength(3),
        Validators.maxLength(80)
      ]
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(120)
      ]
    ],

    subject: [
      '',
      [
        Validators.required,
        trimmedMinLength(5),
        Validators.maxLength(100)
      ]
    ],

    message: [
      '',
      [
        Validators.required,
        trimmedMinLength(15),
        Validators.maxLength(1500)
      ]
    ]
  });

  protected get controls() {
    return this.contactForm.controls;
  }

  protected isInvalid(field: keyof ContactMessage): boolean {
    const control = this.controls[field];

    return control.invalid && control.touched;
  }

  private createMessageBody(data: ContactMessage): string {
    return [
      `${this.i18n.t('form.senderName')}: ${data.name}`,
      `${this.i18n.t('form.senderEmail')}: ${data.email}`,
      '',
      data.message
    ].join('\n');
  }

  protected submit(): void {
    this.feedbackKey.set(null);
    this.submittedData.set(null);

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.feedbackKey.set('form.invalid');

      return;
    }

    const raw = this.contactForm.getRawValue();

    const data: ContactMessage = {
      name: raw.name.trim(),
      email: raw.email.trim(),
      subject: raw.subject.trim(),
      message: raw.message.trim()
    };

    this.submittedData.set(data);

    if (!this.profile.email) {
      this.feedbackKey.set('form.noEmail');

      return;
    }

    const subject = encodeURIComponent(data.subject);

    const body = encodeURIComponent(
      this.createMessageBody(data)
    );

    const mailto =
      `mailto:${this.profile.email}` +
      `?subject=${subject}&body=${body}`;

    this.feedbackKey.set('form.completeSending');

    window.location.href = mailto;
  }

  protected async copyMessage(): Promise<void> {
    const message = this.preparedMessage();

    if (!message) {
      return;
    }

    try {
      await navigator.clipboard.writeText(message);

      this.feedbackKey.set('form.copied');
    } catch {
      this.feedbackKey.set('form.copyError');
    }
  }

  protected resetForm(): void {
    this.contactForm.reset();

    this.feedbackKey.set(null);
    this.submittedData.set(null);
  }
}
