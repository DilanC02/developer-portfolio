import { Component, inject, signal } from '@angular/core';

import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CONTACT_PROFILE } from '../../data/contact.data';
import { ContactMessage } from '../../models/contact.model';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss'
})
export class ContactForm {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly profile = CONTACT_PROFILE;

  protected readonly feedback = signal('');

  protected readonly preparedMessage = signal('');

  protected readonly contactForm = this.fb.group({
    name: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(80),
        Validators.pattern(/\S/)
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
        Validators.minLength(5),
        Validators.maxLength(100),
        Validators.pattern(/\S/)
      ]
    ],

    message: [
      '',
      [
        Validators.required,
        Validators.minLength(15),
        Validators.maxLength(1500),
        Validators.pattern(/\S/)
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

  protected submit(): void {
    this.feedback.set('');
    this.preparedMessage.set('');

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();

      this.feedback.set(
        'Revisa los campos antes de continuar.'
      );

      return;
    }

    const data = this.contactForm.getRawValue();

    const body = [
      `Nombre: ${data.name.trim()}`,
      `Correo: ${data.email.trim()}`,
      '',
      data.message.trim()
    ].join('\n');

    this.preparedMessage.set(
      `Asunto: ${data.subject.trim()}\n\n${body}`
    );

    if (!this.profile.email) {
      this.feedback.set(
        'Mensaje preparado. El correo profesional todavía ' +
        'no está configurado. Puedes copiar el contenido.'
      );

      return;
    }

    const subject = encodeURIComponent(
      data.subject.trim()
    );

    const encodedBody = encodeURIComponent(body);

    const mailto =
      `mailto:${this.profile.email}` +
      `?subject=${subject}&body=${encodedBody}`;

    window.location.href = mailto;

    this.feedback.set(
      'Completa el envío desde tu aplicación de correo.'
    );
  }

  protected async copyMessage(): Promise<void> {
    const message = this.preparedMessage();

    if (!message) {
      return;
    }

    try {
      await navigator.clipboard.writeText(message);

      this.feedback.set(
        'Mensaje copiado correctamente.'
      );
    } catch {
      this.feedback.set(
        'No fue posible copiar automáticamente. ' +
        'Selecciona y copia el mensaje manualmente.'
      );
    }
  }

  protected resetForm(): void {
    this.contactForm.reset();
    this.feedback.set('');
    this.preparedMessage.set('');
  }
}
