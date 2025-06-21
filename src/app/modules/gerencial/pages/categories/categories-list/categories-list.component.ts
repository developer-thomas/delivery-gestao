import { Component, inject } from '@angular/core';
import { CommomTableComponent, TableColumn } from '../../../../shared/components/commom-table/commom-table.component';
import { FilterTableComponent } from '../../../../shared/components/filter-table/filter-table.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseButtonComponent } from '../../../../shared/components/base-button/base-button.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { NewCategoryModalComponent, CategoryFormData } from '../new-category/new-category.component';

interface Category {
  id: number
  name: string
  status: "Ativo" | "Inativo"
  description?: string
}

@Component({
  selector: 'app-categories-list',
  standalone: true,
  imports: [
    CommomTableComponent, 
    FilterTableComponent, 
    PageHeaderComponent,
    BaseButtonComponent
    
  ],
  templateUrl: './categories-list.component.html',
  styleUrl: './categories-list.component.scss'
})
export class CategoriesListComponent {
  private router = inject(Router)
  private activatedRoute = inject(ActivatedRoute)
  private dialog = inject(MatDialog)
  private snackBar = inject(MatSnackBar)

  public title = "Usuários"
  public pageSession = "Usuários"

  public categories: Category[] = []

  public displayedColumns: TableColumn[] = [
    { label: "ID", key: "id", type: "text" },
    { label: "Nome da categoria", key: "name", type: "text" },
    { label: "Status", key: "status", type: "status" },
    { label: "", key: "menu", type: "menu" },
  ]

  constructor() {
    this.loadCategories()
  }

  ngOnInit() {}

  private loadCategories() {
    const categories: Category[] = []
    for (let i = 1; i <= 10; i++) {
      categories.push({
        id: i,
        name: `Categoria ${i}`,
        status: i % 2 === 0 ? "Ativo" : "Inativo",
        description: `Descrição da categoria ${i}`,
      })
    }
    this.categories = categories
  }

  public filter(search: string) {
    // Implementar lógica de filtro
    console.log("Filtrar por:", search)
  }

  public gotoDetailPage(row: Category) {
    this.router.navigate([row.id], { relativeTo: this.activatedRoute })
  }

  public deleteClient(row: Category) {
    // Implementar lógica de exclusão
    console.log("Excluir categoria:", row)
  }

  public newCategory() {
    const dialogRef = this.dialog.open(NewCategoryModalComponent, {
      width: "600px",
      maxWidth: "90vw",
      disableClose: true,
      panelClass: "custom-dialog-container",
    })

    dialogRef.afterClosed().subscribe((result: CategoryFormData | undefined) => {
      if (result) {
        this.handleNewCategory(result)
      }
    })
  }

  private handleNewCategory(categoryData: CategoryFormData) {
    // Simular criação da categoria
    const newCategory: Category = {
      id: this.categories.length + 1,
      name: categoryData.name,
      status: categoryData.status,
      description: categoryData.description,
    }

    this.categories = [newCategory, ...this.categories]

    // Mostrar mensagem de sucesso
    this.snackBar.open("Categoria criada com sucesso!", "Fechar", {
      duration: 3000,
      horizontalPosition: "right",
      verticalPosition: "top",
      panelClass: ["success-snackbar"],
    })
  }
}
