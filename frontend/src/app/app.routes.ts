import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent() {
      return import('./screens/home/home').then((m) => m.Home);
    },
  },
  {
    path: 'counter',
    loadComponent() {
      return import('./screens/counter/counter').then((m) => m.Counter);
    },
  },
  {
    path: 'todos',
    loadComponent() {
      return import('./screens/todos/todos').then((m) => m.Todos);
    },
  },
];
