import { Component, inject } from '@angular/core';
import { CommomTableComponent, TableColumn } from '../../../../shared/components/commom-table/commom-table.component';
import { FilterTableComponent } from '../../../../shared/components/filter-table/filter-table.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommomTableComponent, FilterTableComponent, PageHeaderComponent],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss'
})
export class UsersListComponent {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute)
  
  public title = 'Usuários';
  public pageSession = 'Usuários';


  public users: any[] = [];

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
    let users = [];
    for(let i = 0; i <= 10; i++) {
      users.push({
        id: i,
        name: 'Anderson',
        email: 'anderson@gmail.com',
        gender: i % 2 === 0 ? 'Homem' : 'Mulher',
        district: 'BA',
        city: 'Salvador'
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
