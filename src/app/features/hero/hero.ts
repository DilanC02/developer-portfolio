import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  protected readonly profile = {
    name: 'Dilan Calderón',
    role: 'Computer Science Student',
    description:
      'Transformando ideas en soluciones digitales mediante código, ' +
      'creatividad y tecnología. Apasionado por el desarrollo de software ' +
      'y el aprendizaje continuo.',
    avatar: 'images/avatar.png',
    github: 'https://github.com/DilanC02'
  };
}
