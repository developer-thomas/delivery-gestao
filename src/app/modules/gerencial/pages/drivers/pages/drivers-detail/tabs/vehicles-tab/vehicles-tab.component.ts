import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-vehicles-tab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vehicles-tab.component.html',
  styleUrl: './vehicles-tab.component.scss'
})
export class VehiclesTabComponent {
  vehicle = {
    modelo: "Ford Ka",
    ano: "2016",
    placa: "ASD123",
    cor: "Amarelo",
    quantidadePassageiros: "00000",
  }

  vehicleImages = [
    { id: 1, image: "assets/mock/carro1.jpg", alt: "Veículo - Ângulo 1" },
    { id: 2, image: "assets/mock/carro1.jpg", alt: "Veículo - Ângulo 2" },
    { id: 3, image: "assets/mock/carro1.jpg", alt: "Veículo - Ângulo 3" },
    { id: 4, image: "assets/mock/carro1.jpg", alt: "Veículo - Ângulo 4" },
    { id: 5, image: "assets/mock/carro1.jpg", alt: "Veículo - Ângulo 5" },
    { id: 6, image: "assets/mock/carro1.jpg", alt: "Veículo - Ângulo 6" },
  ]

  vehicleDocuments = [
    { id: 1, image: "assets/mock/document-1.jpg", alt: "Documento do Veículo 1" },
    { id: 2, image: "assets/mock/document-2.jpg", alt: "Documento do Veículo 2" },
    { id: 3, image: "assets/mock/document-3.jpg", alt: "Documento do Veículo 3" },
  ]

  onAccept(): void {
    console.log("Documentação do veículo aceita")
    // Implement accept logic here
  }

  onReject(): void {
    console.log("Documentação do veículo recusada")
    // Implement reject logic here
  }
}
