import { Routes } from '@angular/router';
import { HomePage } from './catalog/home-page/home-page';
import { MusicalWorkDetails } from './catalog/musical-work-details/musical-work-details';
import { MusicalWorkForm } from './catalog/musical-work-form/musical-work-form';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePage },
  { path: 'musical-works/:id', component: MusicalWorkDetails },
  { path: 'musical-works/:id/edit', component: MusicalWorkForm },
];
