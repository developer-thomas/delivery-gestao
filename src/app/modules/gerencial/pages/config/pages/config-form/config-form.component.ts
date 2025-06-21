import { Component, inject, OnInit, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { NgxMaskDirective } from 'ngx-mask';
import { BaseButtonComponent } from '../../../../../shared/components/base-button/base-button.component';
import { PageHeaderComponent } from '../../../../../shared/components/page-header/page-header.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


interface CollaboratorFormData {
  name: string
  cpf: string
  email: string
  password: string
  role: string
  permissions: string[]
  avatar?: File
}

interface Permission {
  id: string
  name: string
  selected: boolean
}

@Component({
  selector: 'app-config-form',
  standalone: true,
  templateUrl: './config-form.component.html',
  styleUrl: './config-form.component.scss',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatRadioModule,
    MatSelectModule,
    MatCheckboxModule,
    CommonModule
  ],
})
export class ConfigFormComponent  {
  private fb = inject(FormBuilder)
  private router = inject(Router)
  private snackBar = inject(MatSnackBar)

  public isSubmitting = false
  public showPassword = false
  public selectedFile: File | null = null

  public collaboratorForm: FormGroup = this.fb.group({
    name: ["", [Validators.required]],
    cpf: ["", [Validators.required]],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6)]],
    role: ["", [Validators.required]],
  })

  public permissions: Permission[] = [
    { id: "dashboard", name: "Dashboard", selected: false },
    { id: "modules1", name: "Módulos", selected: false },
    { id: "modules2", name: "Módulos", selected: false },
    { id: "modules3", name: "Módulos", selected: false },
    { id: "modules4", name: "Módulos", selected: false },
    { id: "modules5", name: "Módulos", selected: false },
  ]

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword
  }

  triggerFileInput() {
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement
    fileInput?.click()
  }

  onFileSelected(event: any) {
    const file = event.target.files[0]
    if (file) {
      this.selectedFile = file
      console.log("Arquivo selecionado:", file)
      // Aqui você pode implementar a lógica de preview da imagem
    }
  }

  togglePermission(index: number) {
    this.permissions[index].selected = !this.permissions[index].selected
  }

  onSubmit() {
    if (this.collaboratorForm.valid) {
      this.isSubmitting = true

      const selectedPermissions = this.permissions.filter((p) => p.selected).map((p) => p.id)

      const formData: CollaboratorFormData = {
        ...this.collaboratorForm.value,
        permissions: selectedPermissions,
        avatar: this.selectedFile || undefined,
      }

      console.log("Dados do formulário:", formData)

      // Simular chamada da API
      setTimeout(() => {
        this.isSubmitting = false
        this.snackBar.open("Colaborador criado com sucesso!", "Fechar", {
          duration: 3000,
          horizontalPosition: "right",
          verticalPosition: "top",
        })
        // this.router.navigate(['/gerencial/config'])
      }, 2000)
    }
  }

  onCancel() {
    this.router.navigate(["/gerencial/config"])
  }
}
