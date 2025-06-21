import { Component } from '@angular/core';
import { CommomTableComponent, TableColumn } from '../../../../../../../shared/components/commom-table/commom-table.component';

@Component({
  selector: 'app-rides-tab',
  standalone: true,
  imports: [CommomTableComponent],
  templateUrl: './rides-tab.component.html',
  styleUrl: './rides-tab.component.scss'
})
export class RidesTabComponent {
  public rides: any[] = [];

  public displayedColumns: TableColumn[] = [
    { label: 'Data', key: 'date', type: 'date' },
    { label: 'ID', key: 'id', type: 'text' },
    { label: 'Partida', key: 'departure', type: 'text' },
    { label: 'Destino', key: 'destination', type: 'text' },
    { label: 'Passageiro', key: 'passanger', type: 'text' },
    { label: 'Status', key: 'status', type: 'status' },
  ];


  constructor() {
    let rides = [];
    for(let i = 0; i <= 5; i++) {
      rides.push({
        date: 'Anderson',
        id: i,
        departure: 'anderson@gmail.com',
        destination: i % 2 === 0 ? 'Homem' : 'Mulher',
        passanger: 'BA',
        status: i % 2 === 0 ? 'Finalizado' : 'Cancelado',
      })
    }

    this.rides = rides;
  }
}
