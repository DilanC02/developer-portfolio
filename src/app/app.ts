import { Component } from '@angular/core';

import { Header } from './layout/header/header';
import { Hero } from './features/hero/hero';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Hero, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
