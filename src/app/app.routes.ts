import { Routes } from '@angular/router';
import { Usuarios } from './usuarios/usuarios';
import { Hero } from './pages/hero/hero-page';

export const routes: Routes = [
  {
    path: '',
    component: Usuarios,
  },
  {
    path: 'hero',
    component: Hero,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
