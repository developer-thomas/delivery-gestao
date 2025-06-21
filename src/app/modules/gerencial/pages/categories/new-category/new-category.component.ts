import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

export interface CategoryFormData {
  name: string
  description: string
  status: "Ativo" | "Inativo"
}

@Component({
  selector: 'app-new-category',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
  ],
  templateUrl: './new-category.component.html',
  styleUrl: './new-category.component.scss'
})
export class NewCategoryModalComponent {
  private fb = inject(FormBuilder)
  private dialogRef = inject(MatDialogRef<NewCategoryModalComponent>)

  public isSubmitting = false

  public categoryForm: FormGroup = this.fb.group({
    name: ["", [Validators.required, Validators.minLength(3)]],
  })

  onSubmit() {
    if (this.categoryForm.valid) {
      this.isSubmitting = true

      const formData = {
        name: this.categoryForm.value.name,
        status: "Ativo" as const,
      }

      // Simular chamada da API
      setTimeout(() => {
        this.isSubmitting = false
        this.dialogRef.close(formData)
      }, 1500)
    }
  }

  onCancel() {
    this.dialogRef.close()
  }

  onFileSelected(event: any) {
    const file = event.target.files[0]
    if (file) {
      console.log("Arquivo selecionado:", file)
      // Aqui você pode implementar a lógica de upload da imagem
    }
  }
}
