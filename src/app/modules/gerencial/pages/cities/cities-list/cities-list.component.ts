import { Component, inject } from '@angular/core';
import { CommomTableComponent, TableColumn } from '../../../../shared/components/commom-table/commom-table.component';
import { FilterTableComponent } from '../../../../shared/components/filter-table/filter-table.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseButtonComponent } from '../../../../shared/components/base-button/base-button.component';

@Component({
  selector: 'app-cities-list',
  standalone: true,
  imports: [CommomTableComponent, FilterTableComponent, PageHeaderComponent, BaseButtonComponent],
  templateUrl: './cities-list.component.html',
  styleUrl: './cities-list.component.scss'
})
export class CitiesListComponent {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute)
  
  public title = 'Cidades';
  public pageSession = 'Cidades';


  public cities: any[] = [];

  public displayedColumns: TableColumn[] = [
    { label: 'ID', key: 'id', type: 'text' },
    { label: 'Salvador', key: 'city', type: 'text' },
    { label: 'CEP', key: 'cep', type: 'text' },
    { label: 'Estado', key: 'district', type: 'text' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: '', key: 'menu', type: 'menu' },
  ];

  constructor() {
    let cities = [];
    for(let i = 0; i <= 10; i++) {
      cities.push({
        id: i,
        city: 'Salvador',
        cep: '00000-000',
        district: 'BA',
        status: i % 2 === 0 ? 'Ativo' : 'Inativo',
      })
    }

    this.cities = cities;
  }

  ngOnInit() {}

  public filter(search: string) {
  }

  public gotoDetailPage(row: any) {
    this.router.navigate([row.id], { relativeTo: this.activatedRoute });
  }

  deleteClient(row: any) {
    // DESCOMENTAR NA INTEGRAÇÃO
    // const deleteUser = confirm('Deseja deletar esse usuário?');
    // if (deleteUser) {
    //   this.clientService.deleteClient(row.id);
    //   this.toastr.success('Cliente excluído com sucesso!')
    // }

    // return

  }
}
