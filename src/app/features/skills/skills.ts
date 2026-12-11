import { Component } from '@angular/core';

interface Technology {
  name: string;
  abbreviation: string;
  category: string;
  color: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
  protected readonly technologies: Technology[] = [
    {
      name: 'Angular',
      abbreviation: 'A',
      category: 'Framework',
      color: '#f43f5e'
    },
    {
      name: 'TypeScript',
      abbreviation: 'TS',
      category: 'Lenguaje',
      color: '#60a5fa'
    },
    {
      name: 'HTML5',
      abbreviation: '5',
      category: 'Frontend',
      color: '#fb923c'
    },
    {
      name: 'SCSS',
      abbreviation: 'S',
      category: 'Estilos',
      color: '#f472b6'
    },
    {
      name: 'Git',
      abbreviation: 'Git',
      category: 'Versionado',
      color: '#fb923c'
    },
    {
      name: 'GitHub',
      abbreviation: 'GH',
      category: 'Plataforma',
      color: '#f8fafc'
    }
  ];
}
