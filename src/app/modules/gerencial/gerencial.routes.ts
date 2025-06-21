import { Routes } from '@angular/router';
import { AdminComponent } from './gerencial.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'usuarios', loadChildren: () => import('./pages/users/users.routes').then((m) => m.routes) },
      { path: 'motoristas', loadChildren: () => import('./pages/drivers/drivers.routes').then((m) => m.routes) },
      { path: 'categorias', loadChildren: () => import('./pages/categories/categories.routes').then((m) => m.routes) },
      { path: 'cidades', loadChildren: () => import('./pages/cities/cities.routes').then((m) => m.routes) },
      { path: 'financeiro', loadChildren: () => import('./pages/financial/financial.routes').then((m) => m.routes) },
      { path: 'configs', loadChildren: () => import('./pages/config/config.routes').then((m) => m.routes) },
    ],
  },
];
