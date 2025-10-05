import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
  { path: 'add-event', loadComponent: () => import('./pages/add-event/add-event').then(m => m.AddEvent) },
  { path: 'event-list', loadComponent: () => import('./pages/event-list/event-list').then(m => m.EventList) },
  { path: '**', redirectTo: 'home' }
];
