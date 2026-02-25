import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/1', pathMatch: 'full' },
  { 
    path: '1', 
    loadComponent: () => import('./designs/design-1/design-1.component')
      .then(m => m.Design1Component) 
  },
  { 
    path: '2', 
    loadComponent: () => import('./designs/design-2/design-2.component')
      .then(m => m.Design2Component) 
  },
  { 
    path: '3', 
    loadComponent: () => import('./designs/design-3/design-3.component')
      .then(m => m.Design3Component) 
  },
  { 
    path: '4', 
    loadComponent: () => import('./designs/design-4/design-4.component')
      .then(m => m.Design4Component) 
  },
  { 
    path: '5', 
    loadComponent: () => import('./designs/design-5/design-5.component')
      .then(m => m.Design5Component) 
  },
];
