import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.scss'
})
export class Education {
  protected readonly education = {
    institution: 'ESPAM MFL',
    fullName:
      'Escuela Superior Politécnica Agropecuaria de Manabí ' +
      'Manuel Félix López',
    degree: 'Computación',
    status: 'En curso',
    country: 'Ecuador'
  };
}
