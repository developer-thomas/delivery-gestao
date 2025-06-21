import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommomTableComponent, TableColumn } from '../../../../../shared/components/commom-table/commom-table.component';
import { FilterTableComponent } from '../../../../../shared/components/filter-table/filter-table.component';
import { PageHeaderComponent } from '../../../../../shared/components/page-header/page-header.component';
import { ClientService } from '../../drivers.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-clients-list',
  standalone: true,
  templateUrl: './drivers-list.component.html',
  styleUrl: './drivers-list.component.scss',
  imports: [
    FilterTableComponent,
    CommomTableComponent,
    PageHeaderComponent,
  ],
})
export class DriversListComponent implements OnInit {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private clientService = inject(ClientService);
  private toastr = inject(ToastrService);
  public title = 'Clientes';
  public pageSession = 'Clientes';

  public clients: any[] = [];

  public displayedColumns: TableColumn[] = [
    { label: 'ID', key: 'id', type: 'text' },
    { label: 'Nome de usuário', key: 'name', type: 'text' },
    { label: 'Email', key: 'email', type: 'text' },
    { label: 'Sexo', key: 'gender', type: 'text' },
    { label: 'UF', key: 'district', type: 'text' },
    { label: 'Cidade', key: 'city', type: 'text' },
    { label: '', key: 'menu', type: 'menu' },
  ];

  constructor() {
    let clients = [];
    for(let i = 0; i <= 10; i++) {
      clients.push({
        id: i,
        name: 'Anderson',
        email: 'anderson@gmail.com',
        gender: i % 2 === 0 ? 'Homem' : 'Mulher',
        district: 'BA',
        city: 'Salvador'
      })
    }

    this.clients = clients;
  }

  ngOnInit() {
    // DESCOMENTAR NA INTEGRAÇÃO
    // this.getClients();
  }

  // DESCOMENTAR NA INTEGRAÇÃO
  // private getClients(search?: string) {
  //   this.clientService.getClients(1, 10, search).subscribe((response) => {
  //     console.log(response);
      
  //     this.clients = response.data;
  //   });
  // }

  public filter(search: string) {
    // DESCOMENTAR NA INTEGRAÇÃO
    // this.getClients(search);
  }

  public gotoDetailPage(row: any) {
    this.router.navigate([row.id], { relativeTo: this.activatedRoute });
  }

  gotoEditPage(row: any) {
    this.router.navigate(['/admin/clients/edit', row.id])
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
