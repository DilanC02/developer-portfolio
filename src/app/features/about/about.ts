import { Component } from '@angular/core';

import { Skills } from '../skills/skills';
import { Education } from '../education/education';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [Skills, Education],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  protected readonly profile = {
    name: 'Dilan Calderón',
    role: 'Computer Science Student',
    country: 'Ecuador',
    description:
      'Soy estudiante de la carrera de Computación, interesado en ' +
      'el desarrollo de software y la creación de soluciones digitales. ' +
      'Me motiva aprender nuevas tecnologías, resolver problemas y ' +
      'mejorar continuamente mis habilidades como desarrollador.',
    objective:
      'Convertirme en un profesional capaz de diseñar y desarrollar ' +
      'soluciones tecnológicas eficientes, seguras y de calidad.'
  };

  protected readonly values = [
    'Curiosidad',
    'Disciplina',
    'Creatividad',
    'Aprendizaje continuo'
  ];

  protected readonly developerCode = [
    'const developer = {',
    '  name: "Dilan Calderón",',
    '  role: "CS Student",',
    '  country: "Ecuador",',
    '  learning: true,',
    '  building: true',
    '};'
  ].join('\n');
}
