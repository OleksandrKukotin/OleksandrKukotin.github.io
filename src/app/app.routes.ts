import { Routes } from '@angular/router';
import { Cv } from './cv/cv';
import { Goals } from './goals/goals';

export const routes: Routes = [
  { path: '', component: Cv, title: 'Oleksandr Kukotin — CV' },
  { path: 'gifts', loadComponent: () => import('./gifts/gifts').then(m => m.Gifts), title: 'Gift Wishlist — Oleksandr Kukotin' },
  { path: 'goals', component: Goals, title: 'Goals — Oleksandr Kukotin' },
  { path: '**', redirectTo: '' },
];
