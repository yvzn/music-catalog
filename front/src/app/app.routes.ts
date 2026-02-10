import { Routes } from '@angular/router';
import { HomePage } from './catalog/home-page/home-page';
import { MusicalWorkDetails } from './catalog/musical-work-details/musical-work-details';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePage },
  { path: 'musical-works/:id', component: MusicalWorkDetails },
];
