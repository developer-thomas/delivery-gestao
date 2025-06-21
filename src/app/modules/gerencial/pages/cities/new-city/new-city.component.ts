/// <reference types="@types/google.maps" />

import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { GoogleMapComponent } from './google-map/google-map.component';

interface MapLocation {
  lat: number
  lng: number
}

interface DistanceConfig {
  distance: number
  pricePerKm: number
}

interface CityFormData {
  name: string
  cep: string
  mainAddress: string
  coverageDistance: number
  driversQuantity: number
  distanceConfigs: DistanceConfig[]
  tollFee: number
  location?: MapLocation
}

@Component({
  selector: 'app-new-city',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, GoogleMapComponent
  ],
  templateUrl: './new-city.component.html',
  styleUrl: './new-city.component.scss'
})
export class NewCityComponent {
  private fb = inject(FormBuilder)
  private router = inject(Router)
  private snackBar = inject(MatSnackBar)

  public isSubmitting = false
  public mapCenter: google.maps.LatLngLiteral = { lat: -23.5505, lng: -46.6333 }

  public cityForm: FormGroup = this.fb.group({
    name: ["", [Validators.required]],
    cep: ["", [Validators.required]],
    mainAddress: ["", [Validators.required]],
    coverageDistance: ["", [Validators.required]],
    driversQuantity: ["", [Validators.required]],
    distanceConfigs: this.fb.array([]),
    tollFee: ["", [Validators.required]],
  })

  constructor() {
    // Adicionar configurações de distância iniciais
    this.addDistanceConfig()
    this.addDistanceConfig()
    this.addDistanceConfig()
  }

  get distanceConfigsArray() {
    return this.cityForm.get("distanceConfigs") as FormArray
  }

  addDistanceConfig() {
    const configGroup = this.fb.group({
      distance: ["", [Validators.required]],
      pricePerKm: ["", [Validators.required]],
    })
    this.distanceConfigsArray.push(configGroup)
  }

  removeDistanceConfig(index: number) {
    if (this.distanceConfigsArray.length > 1) {
      this.distanceConfigsArray.removeAt(index)
    }
  }

  onLocationSelected(location: MapLocation) {
    console.log("Localização selecionada:", location)
    // Aqui você pode atualizar o formulário com a localização selecionada
  }

  onSubmit() {
    if (this.cityForm.valid) {
      this.isSubmitting = true

      const formData: CityFormData = this.cityForm.value

      console.log("Dados do formulário:", formData)

      // Simular chamada da API
      setTimeout(() => {
        this.isSubmitting = false
        this.snackBar.open("Cidade criada com sucesso!", "Fechar", {
          duration: 3000,
          horizontalPosition: "right",
          verticalPosition: "top",
        })
        // this.router.navigate(['/gerencial/cities'])
      }, 2000)
    }
  }

  onCancel() {
    this.router.navigate(["/gerencial/cities"])
  }
}
