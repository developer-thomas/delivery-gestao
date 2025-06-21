import { Component } from '@angular/core';
import { CommomTableComponent, TableColumn } from '../../../../../../../shared/components/commom-table/commom-table.component';

@Component({
  selector: 'app-financial-tab',
  standalone: true,
  imports: [CommomTableComponent],
  templateUrl: './financial-tab.component.html',
  styleUrl: './financial-tab.component.scss'
})
export class FinancialTabComponent {
  public rides: any[] = [];

  public displayedColumns: TableColumn[] = [
    { label: 'Data', key: 'date', type: 'date' },
    { label: 'Nome do usuário', key: 'passenger', type: 'text' },
    { label: 'Pagamento', key: 'payment', type: 'text' },
    { label: 'Valor', key: 'price', type: 'currency' },
 
  ];


  constructor() {

    let rides = [];
    for(let i = 0; i <= 5; i++) {
      rides.push({
        date: '00/00/00',
        passenger: 'Anderson',
        payment: 'Cartão de Crédito',
        price: '0'
      })
    }

    this.rides = rides;
  }
}
