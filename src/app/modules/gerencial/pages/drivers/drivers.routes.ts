import { Routes } from '@angular/router';
import { DriversDetailComponent } from './pages/drivers-detail/drivers-detail.component';
import { DriversListComponent } from './pages/drivers-list/drivers-list.component';

export const routes: Routes = [
  {
    path: '',
    component: DriversListComponent,
  },
  {
    path: ':id',
    component: DriversDetailComponent,
  },
];
