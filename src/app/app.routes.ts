import { Routes } from '@angular/router';
import { Usuarios } from './usuarios/usuarios';
import { Hero } from './pages/hero/hero-page';
import { DragonballPageComponent } from './pages/dragonball/dragonball-page.component';
import { DragonballSuperPageComponent } from './pages/dragonball-super/dragonball-super-page.component';

export const routes: Routes = [
  {
    path: '',
    component: Usuarios,
  },
  {
    path: 'hero',
    component: Hero,
  },
  { path: 'dragonball', component: DragonballPageComponent },
  { path: 'dragonball-super', component: DragonballSuperPageComponent },
  {
    path: '**',
    redirectTo: '',
  },
];
