import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    // Agregamos /pages/ antes de /home
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];