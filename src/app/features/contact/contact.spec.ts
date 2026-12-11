import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { Contact } from './contact';

import {
  Language
} from '../../core/services/language';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;
  let element: HTMLElement;
  let language: Language;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');

    await TestBed.configureTestingModule({
      imports: [Contact]
    }).compileComponents();

    language = TestBed.inject(Language);

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
  });

  afterEach(() => {
    TestBed.resetTestingModule();

    localStorage.removeItem('portfolio-language');

    document.documentElement.lang = 'es';
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the contact section', () => {
    expect(
      element.querySelector('#contacto')
    ).toBeTruthy();
  });

  it('should render four contact cards', () => {
    expect(
      element.querySelectorAll('.contact-card').length
    ).toBe(4);
  });

  it('should render the GitHub profile link', () => {
    const links = Array.from(
      element.querySelectorAll('a')
    );

    expect(
      links.some(
        link =>
          link.getAttribute('href') ===
          'https://github.com/DilanC02'
      )
    ).toBe(true);
  });

  it('should include the contact form', () => {
    expect(
      element.querySelector('app-contact-form')
    ).toBeTruthy();
  });

  it('should translate the contact heading', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    expect(
      element.querySelector('h2')?.textContent
    ).toContain("Let's build something together");
  });

  it('should translate the contact cards', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    const headings = Array.from(
      element.querySelectorAll('.contact-card h3')
    ).map(item => item.textContent?.trim());

    expect(headings).toContain('Email address');
    expect(headings).toContain('Resume');
    expect(headings).toContain('GitHub');
  });

  it('should translate the nested contact form', () => {
    language.setLanguage('en');
    fixture.detectChanges();

    expect(
      element.querySelector('app-contact-form h3')
        ?.textContent
    ).toContain('Send me a message');
  });
});
