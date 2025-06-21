import { Component, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommomTableComponent, TableColumn } from '../../../../shared/components/commom-table/commom-table.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { FilterTableComponent } from '../../../../shared/components/filter-table/filter-table.component';

@Component({
  selector: 'app-financial-list',
  standalone: true,
  imports: [PageHeaderComponent, FilterTableComponent, CommomTableComponent],
  templateUrl: './financial-list.component.html',
  styleUrl: './financial-list.component.scss'
})
export class FinancialListComponent {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute)
  
  public title = 'Financeiro';
  public pageSession = 'Financeiro';


  public financial: any[] = [];

  public displayedColumns: TableColumn[] = [
    { label: 'Data', key: 'date', type: 'text' },
    { label: 'Nome de usuário', key: 'name', type: 'text' },
    { label: 'Método de Pagamento', key: 'payment', type: 'text' },
    { label: 'Valor', key: 'price', type: 'currency' },
    { label: 'Status', key: 'status', type: 'text' },
  ];

  constructor() {
    let financial = [];
    for(let i = 0; i <= 10; i++) {
      financial.push({
        date: '00/00/00',
        name: 'Anderson',
        payment: 'anderson@gmail.com',
        price: '0',
        status: i % 2 === 0 ? 'Pago' : 'Em Aberto',
      })
    }

    this.financial = financial;
  }

  ngOnInit() {}

  public filter(search: string) {
  }

  public gotoDetailPage(row: any) {
    this.router.navigate([row.id], { relativeTo: this.activatedRoute });
  }

  deleteClient(row: any) {
  }
}
