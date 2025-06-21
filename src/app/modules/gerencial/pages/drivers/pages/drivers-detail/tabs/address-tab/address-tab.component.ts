import { Component } from '@angular/core';

@Component({
  selector: 'app-address-tab',
  standalone: true,
  imports: [],
  templateUrl: './address-tab.component.html',
  styleUrl: './address-tab.component.scss'
})
export class AddressTabComponent {
  address = {
    logradouro: "Nome da rua",
    numero: "00",
    bairro: "Nome do bairro",
    cidade: "Nome da cidade",
    estado: "BA",
    cep: "000000",
  }
}
