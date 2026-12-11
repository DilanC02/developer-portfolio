import {
  Component,
  inject
} from '@angular/core';

import { Header } from './layout/header/header';

import { Hero } from './features/hero/hero';

import { About } from './features/about/about';

import { Projects } from './features/projects/projects';

import { Contact } from './features/contact/contact';

import { Footer } from './layout/footer/footer';

import {
  BackToTop
} from './shared/components/back-to-top/back-to-top';

import {
  Language
} from './core/services/language';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Hero,
    About,
    Projects,
    Contact,
    Footer,
    BackToTop
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly i18n = inject(Language);
}
