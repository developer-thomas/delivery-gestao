import { Routes } from '@angular/router';
import { CitiesListComponent } from './cities-list/cities-list.component';
import { NewCityComponent } from './new-city/new-city.component';

export const routes: Routes = [
  {
    path: '',
    component: CitiesListComponent,
  },
  {
    path: 'form',
    component: NewCityComponent,
  },

];
