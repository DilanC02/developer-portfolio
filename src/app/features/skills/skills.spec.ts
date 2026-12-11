import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Skills } from './skills';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skills]
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the skills heading', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h3')?.textContent)
      .toContain('Stack tecnológico');
  });

  it('should render six technologies', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('.technology-item').length)
      .toBe(6);
  });

  it('should display Angular and TypeScript', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Angular');
    expect(element.textContent).toContain('TypeScript');
  });
});
