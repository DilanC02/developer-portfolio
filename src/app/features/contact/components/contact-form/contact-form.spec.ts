import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { ContactForm } from './contact-form';

import {
  Language
} from '../../../../core/services/language';

describe('ContactForm', () => {
  let component: ContactForm;
  let fixture: ComponentFixture<ContactForm>;
  let element: HTMLElement;
  let language: Language;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [ContactForm]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(ContactForm);
    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem('portfolio-language');

    document.documentElement.lang = 'es';
  });

  function fillField(id: string, value: string): void {
    const field = element.querySelector(
      `#${id}`
    ) as HTMLInputElement | HTMLTextAreaElement;

    field.value = value;

    field.dispatchEvent(
      new Event('input', { bubbles: true })
    );

    field.dispatchEvent(
      new Event('blur', { bubbles: true })
    );

    fixture.detectChanges();
  }

  function fillValidForm(): void {
    fillField('contact-name', 'Usuario de prueba');

    fillField(
      'contact-email',
      'usuario@example.com'
    );

    fillField(
      'contact-subject',
      'Propuesta profesional'
    );

    fillField(
      'contact-message',
      'Este es un mensaje de prueba para el portafolio.'
    );
  }

  function submitForm(): void {
    const form = element.querySelector(
      'form'
    ) as HTMLFormElement;

    form.dispatchEvent(
      new Event('submit', {
        bubbles: true,
        cancelable: true
      })
    );

    fixture.detectChanges();
  }

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render four form fields', () => {
    expect(
      element.querySelectorAll('input, textarea').length
    ).toBe(4);
  });

  it('should reject an empty form', () => {
    submitForm();

    expect(
      element.querySelector('.form-feedback')
        ?.textContent
    ).toContain('Revisa los campos');
  });

  it('should validate the email field', () => {
    fillField('contact-email', 'invalid-email');

    expect(
      element.querySelector('#email-error')
        ?.textContent
    ).toContain('correo electrónico válido');
  });

  it('should reject a short message', () => {
    fillField('contact-message', 'Hola');

    expect(
      element.querySelector('#message-error')
        ?.textContent
    ).toContain('15 caracteres');
  });

  it('should prepare a valid message', () => {
    fillValidForm();
    submitForm();

    expect(
      element.querySelector('.message-preview pre')
        ?.textContent
    ).toContain('Propuesta profesional');
  });

  it('should clear the form', () => {
    fillValidForm();

    const resetButton = element.querySelector(
      'button[type="button"]'
    ) as HTMLButtonElement;

    resetButton.click();
    fixture.detectChanges();

    const nameInput = element.querySelector(
      '#contact-name'
    ) as HTMLInputElement;

    expect(nameInput.value).toBe('');
  });

  it('should update the character counter', () => {
    fillField('contact-message', 'Hola mundo');

    expect(
      element.querySelector('.character-count')
        ?.textContent
    ).toContain('10/1500');
  });

  it('should translate form labels', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    expect(
      element.querySelector('label[for="contact-name"]')
        ?.textContent
    ).toContain('Full name');
  });

  it('should translate placeholders', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    const input = element.querySelector(
      '#contact-name'
    ) as HTMLInputElement;

    expect(input.placeholder).toBe('Your name');
  });

  it('should translate validation messages', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    fillField('contact-email', 'invalid-email');

    expect(
      element.querySelector('#email-error')
        ?.textContent
    ).toContain('Enter a valid email address');
  });

  it('should translate existing feedback', () => {
    submitForm();

    language.setLanguage('en');
    fixture.detectChanges();

    expect(
      element.querySelector('.form-feedback')
        ?.textContent
    ).toContain('Review the fields');
  });

  it('should preserve form data when changing languages', () => {
    fillValidForm();

    language.setLanguage('en');
    fixture.detectChanges();

    const input = element.querySelector(
      '#contact-name'
    ) as HTMLInputElement;

    expect(input.value).toBe('Usuario de prueba');
  });

  it('should translate a prepared message', () => {
    fillValidForm();
    submitForm();

    language.setLanguage('en');
    fixture.detectChanges();

    const preview = element.querySelector(
      '.message-preview pre'
    )?.textContent;

    expect(preview).toContain('Subject:');
    expect(preview).toContain('Name:');
    expect(preview).toContain('Email:');
    expect(preview).toContain('Propuesta profesional');
  });

  it('should reject names padded with spaces', () => {
    fillField('contact-name', 'A     ');

    expect(
      element.querySelector('#name-error')
        ?.textContent
    ).toContain('3 caracteres');
  });
});
