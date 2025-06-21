import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { CategoriesTabComponent } from './tabs/categories-tab/categories-tab.component';
import { DriversTabComponent } from './tabs/drivers-tab/drivers-tab.component';
import { FinancialTabComponent } from './tabs/financial-tab/financial-tab.component';
import { UsersTabComponent } from './tabs/users-tab/users-tab.component';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

interface MenuItem {
  icon: string
  label: string
  route: string
  active?: boolean
}

interface DateRange {
  label: string
  value: string
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  imports: [
    CommonModule,
    MatTabsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    UsersTabComponent,
    DriversTabComponent,
    CategoriesTabComponent,
    FinancialTabComponent,
    FormsModule,
    PageHeaderComponent
  ],
})
export class DashboardComponent {
  private router = inject(Router)

  public selectedTabIndex = 0
  public selectedDateRange = "2023-03-01_2023-03-09"

  public dateRanges: DateRange[] = [
    { label: "1 de Mar de 2023 a 9 de Mar de 2023", value: "2023-03-01_2023-03-09" },
    { label: "10 de Mar de 2023 a 16 de Mar de 2023", value: "2023-03-10_2023-03-16" },
    { label: "17 de Mar de 2023 a 23 de Mar de 2023", value: "2023-03-17_2023-03-23" },
    { label: "Último mês", value: "last-month" },
    { label: "Últimos 3 meses", value: "last-3-months" },
  ]
}
