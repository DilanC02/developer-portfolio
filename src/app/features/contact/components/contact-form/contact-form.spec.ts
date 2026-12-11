import { ComponentFixture, TestBed } from '@angular/core/testing';

import { vi } from 'vitest';

import { ContactForm } from './contact-form';

import { Language } from '../../../../core/services/language';
import { MAILTO_NAVIGATOR } from '../../../../core/services/mailto-navigator';

import { CONTACT_PROFILE } from '../../data/contact.data';

describe('ContactForm', () => {
  let component: ContactForm;
  let fixture: ComponentFixture<ContactForm>;
  let element: HTMLElement;
  let language: Language;

  const writeText = vi.fn();
  const navigateToMailto = vi.fn();

  const originalProfile = {
    ...CONTACT_PROFILE,
  };
  let clipboardDescriptor: PropertyDescriptor | undefined;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    Object.assign(CONTACT_PROFILE, originalProfile, {
      email: null,
    });

    writeText.mockReset();

    writeText.mockResolvedValue(undefined);

    navigateToMailto.mockReset();

    clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText,
      },
    });

    await TestBed.configureTestingModule({
      imports: [ContactForm],
      providers: [
        {
          provide: MAILTO_NAVIGATOR,
          useValue: navigateToMailto,
        },
      ],
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(ContactForm);

    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    Object.assign(CONTACT_PROFILE, originalProfile);

    vi.restoreAllMocks();

    if (clipboardDescriptor) {
      Object.defineProperty(navigator, 'clipboard', clipboardDescriptor);
    } else {
      Reflect.deleteProperty(navigator, 'clipboard');
    }

    localStorage.removeItem('portfolio-language');

    document.documentElement.lang = 'es';
  });

  function fillField(id: string, value: string): void {
    const field = element.querySelector(`#${id}`) as HTMLInputElement | HTMLTextAreaElement;

    field.value = value;

    field.dispatchEvent(
      new Event('input', {
        bubbles: true,
      }),
    );

    field.dispatchEvent(
      new Event('blur', {
        bubbles: true,
      }),
    );

    fixture.detectChanges();
  }

  function fillValidForm(): void {
    fillField('contact-name', 'Usuario de prueba');

    fillField('contact-email', 'usuario@example.com');

    fillField('contact-subject', 'Propuesta profesional');

    fillField('contact-message', 'Este es un mensaje de prueba para el portafolio.');
  }

  function submitForm(): void {
    const form = element.querySelector('form') as HTMLFormElement;

    form.dispatchEvent(
      new Event('submit', {
        bubbles: true,
        cancelable: true,
      }),
    );

    fixture.detectChanges();
  }

  function getButton(text: string): HTMLButtonElement {
    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('button'));

    const button = buttons.find((item) => item.textContent?.includes(text));

    if (!button) {
      throw new Error(`Button not found: ${text}`);
    }

    return button;
  }

  async function copyPreparedMessage(label = 'Copiar mensaje'): Promise<void> {
    getButton(label).click();

    await fixture.whenStable();

    fixture.detectChanges();
  }

  // ========================================
  // EXISTING TESTS
  // ========================================

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render four form fields', () => {
    expect(element.querySelectorAll('input, textarea').length).toBe(4);
  });

  it('should reject an empty form', () => {
    submitForm();

    expect(element.querySelector('.form-feedback')?.textContent).toContain('Revisa los campos');
  });

  it('should validate the email field', () => {
    fillField('contact-email', 'invalid-email');

    expect(element.querySelector('#email-error')?.textContent).toContain(
      'correo electrónico válido',
    );
  });

  it('should reject a short message', () => {
    fillField('contact-message', 'Hola');

    expect(element.querySelector('#message-error')?.textContent).toContain('15 caracteres');
  });

  it('should prepare a valid message', () => {
    fillValidForm();

    submitForm();

    expect(element.querySelector('.message-preview pre')?.textContent).toContain(
      'Propuesta profesional',
    );
  });

  it('should clear the form', () => {
    fillValidForm();

    getButton('Limpiar').click();

    fixture.detectChanges();

    const nameInput = element.querySelector('#contact-name') as HTMLInputElement;

    expect(nameInput.value).toBe('');
  });

  it('should update the character counter', () => {
    fillField('contact-message', 'Hola mundo');

    expect(element.querySelector('.character-count')?.textContent).toContain('10/1500');
  });

  it('should translate form labels', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('label[for="contact-name"]')?.textContent).toContain('Full name');
  });

  it('should translate placeholders', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    const input = element.querySelector('#contact-name') as HTMLInputElement;

    expect(input.placeholder).toBe('Your name');
  });

  it('should translate validation messages', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    fillField('contact-email', 'invalid-email');

    expect(element.querySelector('#email-error')?.textContent).toContain(
      'Enter a valid email address',
    );
  });

  it('should translate existing feedback', () => {
    submitForm();

    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.form-feedback')?.textContent).toContain('Review the fields');
  });

  it('should preserve form data when changing languages', () => {
    fillValidForm();

    language.setLanguage('en');

    fixture.detectChanges();

    const input = element.querySelector('#contact-name') as HTMLInputElement;

    expect(input.value).toBe('Usuario de prueba');
  });

  it('should translate a prepared message', () => {
    fillValidForm();

    submitForm();

    language.setLanguage('en');

    fixture.detectChanges();

    const preview = element.querySelector('.message-preview pre')?.textContent;

    expect(preview).toContain('Subject:');
    expect(preview).toContain('Name:');
    expect(preview).toContain('Email:');

    expect(preview).toContain('Propuesta profesional');
  });

  it('should reject names padded with spaces', () => {
    fillField('contact-name', 'A     ');

    expect(element.querySelector('#name-error')?.textContent).toContain('3 caracteres');
  });

  // ========================================
  // NEW COVERAGE TESTS - V0.7.0
  // ========================================

  it('should copy the prepared message', async () => {
    fillValidForm();

    submitForm();

    const preview = element.querySelector('.message-preview pre')?.textContent;

    await copyPreparedMessage();

    expect(writeText).toHaveBeenCalledTimes(1);

    expect(writeText).toHaveBeenCalledWith(preview);

    expect(element.querySelector('.form-feedback')?.textContent).toContain(
      'Mensaje copiado correctamente',
    );
  });

  it('should handle clipboard errors', async () => {
    writeText.mockRejectedValueOnce(new Error('Clipboard access denied'));

    fillValidForm();

    submitForm();

    await copyPreparedMessage();

    expect(element.querySelector('.form-feedback')?.textContent).toContain(
      'No fue posible copiar automáticamente',
    );
  });

  it('should translate clipboard success feedback', async () => {
    fillValidForm();

    submitForm();

    await copyPreparedMessage();

    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.form-feedback')?.textContent).toContain(
      'Message copied successfully',
    );
  });

  it('should translate clipboard error feedback', async () => {
    writeText.mockRejectedValueOnce(new Error('Clipboard unavailable'));

    fillValidForm();

    submitForm();

    language.setLanguage('en');

    fixture.detectChanges();

    await copyPreparedMessage('Copy message');

    expect(element.querySelector('.form-feedback')?.textContent).toContain(
      'Automatic copying failed',
    );
  });

  it('should not display a copy button before submission', () => {
    const buttons = Array.from(element.querySelectorAll('button'));

    expect(buttons.some((button) => button.textContent?.includes('Copiar mensaje'))).toBe(false);
  });

  it('should clear a prepared message when resetting', () => {
    fillValidForm();

    submitForm();

    expect(element.querySelector('.message-preview')).toBeTruthy();

    getButton('Limpiar').click();

    fixture.detectChanges();

    expect(element.querySelector('.message-preview')).toBeNull();

    expect(element.querySelector('.form-feedback')).toBeNull();
  });

  it('should reject subjects padded with spaces', () => {
    fillField('contact-subject', 'Hi        ');

    expect(element.querySelector('#subject-error')?.textContent).toContain('5 caracteres');
  });

  it('should reject messages containing only whitespace', () => {
    fillField('contact-message', '                    ');

    expect(element.querySelector('#message-error')?.textContent).toContain('15 caracteres');
  });

  it('should trim the prepared message fields', () => {
    fillValidForm();

    fillField('contact-name', '  Usuario de prueba  ');

    fillField('contact-subject', '  Propuesta profesional  ');

    submitForm();

    const preview = element.querySelector('.message-preview pre')?.textContent;

    expect(preview).toContain('Nombre: Usuario de prueba');

    expect(preview).toContain('Asunto: Propuesta profesional');

    expect(preview).not.toContain('Nombre:   Usuario');
  });

  it('should remove the previous preview after invalid submission', () => {
    fillValidForm();

    submitForm();

    expect(element.querySelector('.message-preview')).toBeTruthy();

    fillField('contact-email', 'invalid-email');

    submitForm();

    expect(element.querySelector('.message-preview')).toBeNull();

    expect(element.querySelector('.form-feedback')?.textContent).toContain('Revisa los campos');
  });

  it('should copy the message using English labels', async () => {
    fillValidForm();

    submitForm();

    language.setLanguage('en');

    fixture.detectChanges();

    await copyPreparedMessage('Copy message');

    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('Subject:'));

    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('Name: Usuario de prueba'));
  });

  it('should reset the message character counter', () => {
    fillValidForm();

    getButton('Limpiar').click();

    fixture.detectChanges();

    expect(element.querySelector('.character-count')?.textContent).toContain('0/1500');
  });
  it('should not navigate when the contact email is unavailable', () => {
    fillValidForm();

    submitForm();

    expect(navigateToMailto).not.toHaveBeenCalled();

    expect(element.querySelector('.message-preview')).toBeTruthy();
  });

  it('should prepare a correctly encoded mailto URL', () => {
    Object.assign(CONTACT_PROFILE, {
      email: 'developer@example.com',
    });

    fillValidForm();

    fillField('contact-subject', 'Consulta & colaboración');

    submitForm();

    expect(navigateToMailto).toHaveBeenCalledTimes(1);

    const url = new URL(navigateToMailto.mock.calls[0][0]);

    expect(url.protocol).toBe('mailto:');

    expect(url.pathname).toBe('developer@example.com');

    expect(url.searchParams.get('subject')).toBe('Consulta & colaboración');

    const body = url.searchParams.get('body');

    expect(body).toContain('Usuario de prueba');

    expect(body).toContain('usuario@example.com');

    expect(body).toContain('Este es un mensaje de prueba para el portafolio.');
  });

  it('should not navigate when the form is invalid', () => {
    Object.assign(CONTACT_PROFILE, {
      email: 'developer@example.com',
    });

    submitForm();

    expect(navigateToMailto).not.toHaveBeenCalled();

    expect(element.querySelector('.message-preview')).toBeNull();
  });
});
