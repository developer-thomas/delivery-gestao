import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTabsModule } from '@angular/material/tabs';
import { DocumentsTabComponent } from './tabs/documents-tab/documents-tab.component';
import { FinancialTabComponent } from './tabs/financial-tab/financial-tab.component';
import { RatingsTabComponent } from './tabs/ratings-tab/ratings-tab.component';
import { RidesTabComponent } from './tabs/rides-tab/rides-tab.component';
import { VehiclesTabComponent } from './tabs/vehicles-tab/vehicles-tab.component';
import { AddressTabComponent } from './tabs/address-tab/address-tab.component';
import { PageHeaderComponent } from '../../../../../shared/components/page-header/page-header.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clients-detail',
  standalone: true,
  templateUrl: './drivers-detail.component.html',
  styleUrl: './drivers-detail.component.scss',
  imports: [
    MatCardModule,
    MatSlideToggleModule,
    MatTabsModule,
    MatIconModule,
    RidesTabComponent,
    DocumentsTabComponent,
    VehiclesTabComponent,
    RatingsTabComponent,
    FinancialTabComponent,
    AddressTabComponent,
    PageHeaderComponent,
    CommonModule
  ],
})
export class DriversDetailComponent implements OnInit {
  pageSession = "Detalhes do Motorista"
  title = "MOTORISTA"

  activeTab = "corridas"

  tabs = [
    { id: "corridas", label: "Corridas" },
    { id: "documentos", label: "Documentos" },
    { id: "veiculo", label: "Veículo" },
    { id: "endereco", label: "Endereço" },
    { id: "avaliacoes", label: "Avaliações" },
    { id: "financeiro", label: "Financeiro" },
  ]

  driver = {
    name: "Marina Silva",
    phone: "(00) 00000-0000",
    email: "mail@email.com",
    birthdate: "00/00/00",
    cpf: "000000000-00",
    state: "BA",
    city: "Salvador",
    gender: "Masculino",
    score: 5,
  }

  constructor() {}

  ngOnInit(): void {}

  setActiveTab(tabId: string): void {
    this.activeTab = tabId
  }
}
