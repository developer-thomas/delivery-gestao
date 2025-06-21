import { Component } from '@angular/core';
import { ISidenavRoute, SidenavComponent } from '../shared/components/sidenav/sidenav.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  template: '<app-sidenav [routes]="routes"></app-sidenav>',
  imports: [
    SidenavComponent,
  ],
})
export class AdminComponent {
  routes: ISidenavRoute[] = [
    { label: 'dashboard', route: 'dashboard', icon: 'analytics' },
    { label: 'usuarios', route: 'usuarios', icon: 'person' },
    { label: 'motoristas', route: 'motoristas', icon: 'toys' },
    { label: 'categorias', route: 'categorias', icon: 'category' },
    { label: 'cidades', route: 'cidades', icon: 'apartment' },
    { label: 'financeiro', route: 'financeiro', icon: 'equalizer' },
    { label: 'acessos', route: 'configs', icon: 'settings' },
  ];
}
