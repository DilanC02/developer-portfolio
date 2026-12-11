import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { Contact } from './contact';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact]
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;

    fixture.detectChanges();

    element = fixture.nativeElement;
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
});
