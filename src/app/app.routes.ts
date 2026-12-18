import { Routes } from '@angular/router';
import { Cv } from './cv/cv';
import { Gifts } from './gifts/gifts';
import { Goals } from './goals/goals';

export const routes: Routes = [
  { path: '', component: Cv, title: 'Oleksandr Kukotin — CV' },
  { path: 'gifts', component: Gifts, title: 'Gift Wishlist — Oleksandr Kukotin' },
  { path: 'goals', component: Goals, title: 'Goals — Oleksandr Kukotin' },
  { path: '**', redirectTo: '' },
];
