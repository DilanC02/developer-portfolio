import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Contact } from './contact';

import { Language } from '../../core/services/language';

import { CONTACT_PROFILE } from './data/contact.data';

describe('Contact', () => {
  let component: Contact;

  let fixture: ComponentFixture<Contact>;

  let element: HTMLElement;

  let language: Language;

  const originalProfile = {
    ...CONTACT_PROFILE,
  };

  function configureProfile(values: {
    email?: string | null;
    linkedinUrl?: string | null;
    cvUrl?: string | null;
  }): void {
    Object.assign(CONTACT_PROFILE, values);
  }

  function createFixture(): void {
    fixture = TestBed.createComponent(Contact);

    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  }

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    Object.assign(CONTACT_PROFILE, originalProfile, {
      email: null,
      linkedinUrl: null,
      cvUrl: null,
    });

    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();

    language = TestBed.inject(Language);

    createFixture();
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    Object.assign(CONTACT_PROFILE, originalProfile);

    localStorage.removeItem('portfolio-language');

    document.documentElement.lang = 'es';
  });

  function recreateWithProfile(values: {
    email?: string | null;
    linkedinUrl?: string | null;
    cvUrl?: string | null;
  }): void {
    fixture.destroy();

    configureProfile(values);

    createFixture();
  }

  // ========================================
  // BASIC COMPONENT TESTS
  // ========================================

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the contact section', () => {
    expect(element.querySelector('#contacto')).toBeTruthy();
  });

  it('should render four contact cards', () => {
    expect(element.querySelectorAll('.contact-card').length).toBe(4);
  });

  it('should render the GitHub profile link', () => {
    const links = Array.from(element.querySelectorAll('a'));

    expect(links.some((link) => link.getAttribute('href') === 'https://github.com/DilanC02')).toBe(
      true,
    );
  });

  it('should include the contact form', () => {
    expect(element.querySelector('app-contact-form')).toBeTruthy();
  });

  // ========================================
  // INTERNATIONALIZATION TESTS
  // ========================================

  it('should translate the contact heading', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('h2')?.textContent).toContain("Let's build something together");
  });

  it('should translate the contact cards', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    const headings = Array.from(element.querySelectorAll('.contact-card h3')).map((item) =>
      item.textContent?.trim(),
    );

    expect(headings).toContain('Email address');

    expect(headings).toContain('Resume');

    expect(headings).toContain('GitHub');
  });

  it('should translate the nested contact form', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('app-contact-form h3')?.textContent).toContain(
      'Send me a message',
    );
  });

  // ========================================
  // PROFESSIONAL CONTACT TESTS
  // ========================================

  it('should display pending contact information', () => {
    const pending = Array.from(element.querySelectorAll('.pending-text')).map((item) =>
      item.textContent?.trim(),
    );

    expect(pending).toContain('Pendiente de configurar');

    expect(pending).toContain('Próximamente');

    expect(pending).toContain('En preparación');
  });

  it('should display an email link when configured', () => {
    recreateWithProfile({
      email: 'developer@example.com',
    });

    const link = element.querySelector('a[href="mailto:developer@example.com"]');

    expect(link).toBeTruthy();

    expect(link?.textContent).toContain('Enviar correo');
  });

  it('should display a LinkedIn link when configured', () => {
    const linkedinUrl = 'https://example.com/linkedin';

    recreateWithProfile({
      linkedinUrl,
    });

    const link = element.querySelector(`a[href="${linkedinUrl}"]`);

    expect(link).toBeTruthy();

    expect(link?.getAttribute('target')).toBe('_blank');

    expect(link?.getAttribute('rel')).toContain('noopener');
  });

  it('should display a resume link when configured', () => {
    recreateWithProfile({
      cvUrl: 'documents/test-cv.pdf',
    });

    const link = element.querySelector('a[href="documents/test-cv.pdf"]');

    expect(link).toBeTruthy();

    expect(link?.hasAttribute('download')).toBe(true);

    expect(link?.textContent).toContain('Descargar CV');
  });

  it('should display all configured contact links', () => {
    recreateWithProfile({
      email: 'developer@example.com',

      linkedinUrl: 'https://example.com/linkedin',

      cvUrl: 'documents/test-cv.pdf',
    });

    expect(element.querySelectorAll('.contact-card a').length).toBe(4);

    expect(element.querySelectorAll('.pending-text').length).toBe(0);
  });

  it('should translate pending contact information', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    const pending = Array.from(element.querySelectorAll('.pending-text')).map((item) =>
      item.textContent?.trim(),
    );

    expect(pending).toContain('Not configured yet');

    expect(pending).toContain('Coming soon');

    expect(pending).toContain('In preparation');
  });

  it('should translate configured contact links', () => {
    recreateWithProfile({
      email: 'developer@example.com',

      linkedinUrl: 'https://example.com/linkedin',

      cvUrl: 'documents/test-cv.pdf',
    });

    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('a[href="mailto:developer@example.com"]')?.textContent).toContain(
      'Send email',
    );

    expect(element.querySelector('a[href="documents/test-cv.pdf"]')?.textContent).toContain(
      'Download resume',
    );
  });

  it('should translate professional availability', () => {
    language.setLanguage('en');

    fixture.detectChanges();

    expect(element.querySelector('.availability')?.textContent).toContain(
      'Learning and professional growth',
    );
  });
  it('should render the official professional email link', () => {
    recreateWithProfile({
      email: originalProfile.email,
    });

    const email = 'dilan6517@gmail.com';

    const link = element.querySelector(`a[href="mailto:${email}"]`);

    expect(originalProfile.email).toBe(email);

    expect(link).toBeTruthy();

    expect(link?.textContent).toContain('Enviar correo');
  });

  it('should render the official LinkedIn profile link', () => {
    recreateWithProfile({
      linkedinUrl: originalProfile.linkedinUrl,
    });

    const linkedinUrl = 'https://www.linkedin.com/in/dilan-calder%C3%B3n-432053202/';

    const link = element.querySelector(`a[href="${linkedinUrl}"]`);

    expect(originalProfile.linkedinUrl).toBe(linkedinUrl);

    expect(link).toBeTruthy();

    expect(link?.getAttribute('target')).toBe('_blank');

    expect(link?.getAttribute('rel')).toContain('noopener');

    expect(link?.getAttribute('rel')).toContain('noreferrer');
  });

  it('should render the configured professional contact profile', () => {
    recreateWithProfile({
      email: originalProfile.email,
      linkedinUrl: originalProfile.linkedinUrl,
      cvUrl: originalProfile.cvUrl,
    });

    expect(element.querySelector('a[href="mailto:dilan6517@gmail.com"]')).toBeTruthy();

    expect(
      element.querySelector('a[href="https://www.linkedin.com/in/dilan-calder%C3%B3n-432053202/"]'),
    ).toBeTruthy();

    expect(element.querySelector('a[href="https://github.com/DilanC02"]')).toBeTruthy();
  });
});
