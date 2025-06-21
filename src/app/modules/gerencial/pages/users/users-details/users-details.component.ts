import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggle } from '@angular/material/slide-toggle';

interface UserData {
  name: string
  email: string
  birthDate: string
  state: string
  city: string
  phone: string
  cpf: string
  gender: string
  avatar?: string
}

interface Review {
  id: number
  rating: number
  timeAgo: string
  content: string
  company: string
}

@Component({
  selector: 'app-users-details',
  standalone: true,
  imports: [MatIconModule, CommonModule, MatCardModule, MatSlideToggle],
  templateUrl: './users-details.component.html',
  styleUrl: './users-details.component.scss'
})
export class UsersDetailsComponent {
  userData: UserData = {
    name: "Marina Silva",
    email: "mail@email.com",
    birthDate: "00/00/00",
    state: "BA",
    city: "Salvador",
    phone: "(00) 00000-0000",
    cpf: "000000000-00",
    gender: "Masculino",
  }

  reviews: Review[] = [
    {
      id: 1,
      rating: 4,
      timeAgo: "1 Semana atrás",
      content:
        "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to",
      company: "Empresa",
    },
    {
      id: 2,
      rating: 4,
      timeAgo: "1 Semana atrás",
      content:
        "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to",
      company: "Empresa",
    },
    {
      id: 3,
      rating: 4,
      timeAgo: "1 Semana atrás",
      content:
        "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to",
      company: "Empresa",
    },
  ]

  getStarArray(rating: number): boolean[] {
    return Array.from({ length: 5 }, (_, index) => index < rating)
  }
}
