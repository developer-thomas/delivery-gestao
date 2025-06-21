import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BaseButtonComponent } from '../../../../../shared/components/base-button/base-button.component';
import { CommomTableComponent, TableColumn } from '../../../../../shared/components/commom-table/commom-table.component';
import { FilterTableComponent } from '../../../../../shared/components/filter-table/filter-table.component';
import { PageHeaderComponent } from '../../../../../shared/components/page-header/page-header.component';
import { ConfigResponse, ConfigService } from '../../config.service';

@Component({
  selector: 'app-config-list',
  standalone: true,
  templateUrl: './config-list.component.html',
  styleUrl: './config-list.component.scss',
  imports: [
    FilterTableComponent,
    CommomTableComponent,
    PageHeaderComponent,
    BaseButtonComponent,
  ],
})
export class ConfigListComponent implements OnInit {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute)
  
  public title = 'Acessos';
  public pageSession = 'Acessos';


  public users: any[] = [];

  public displayedColumns: TableColumn[] = [
    { label: 'ID', key: 'id', type: 'text' },
    { label: 'Nome', key: 'name', type: 'text' },
    { label: 'Email', key: 'email', type: 'text' },
    { label: 'Acesso', key: 'access', type: 'text' },
    { label: 'Status', key: 'status', type: 'text' },
    { label: '', key: 'menu', type: 'menu' },
  ];

  constructor() {
    let users = [];
    for(let i = 0; i <= 10; i++) {
      users.push({
        id: i,
        name: 'Anderson',
        email: 'anderson@gmail.com',
        access: 'Admin',
        status: i % 2 === 0 ? 'Ativo' : "Inativo"
      })
    }

    this.users = users;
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
