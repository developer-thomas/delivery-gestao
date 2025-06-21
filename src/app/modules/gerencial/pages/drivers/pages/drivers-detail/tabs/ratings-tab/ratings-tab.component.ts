import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export interface Rating {
  id: number
  stars: number
  timeAgo: string
  comment: string
  reviewerName: string
  reviewerAvatar?: string
}

@Component({
  selector: 'app-ratings-tab',
  standalone: true,
  imports: [MatIconModule, CommonModule],
  templateUrl: './ratings-tab.component.html',
  styleUrl: './ratings-tab.component.scss'
})
export class RatingsTabComponent {
  ratings: Rating[] = [
    {
      id: 1,
      stars: 4,
      timeAgo: "1 Semana atrás",
      comment:
        "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to",
      reviewerName: "Empresa",
    },
    {
      id: 2,
      stars: 4,
      timeAgo: "1 Semana atrás",
      comment:
        "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to",
      reviewerName: "Empresa",
    },
    {
      id: 3,
      stars: 4,
      timeAgo: "1 Semana atrás",
      comment:
        "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to",
      reviewerName: "Empresa",
    },
  ]

  getStarsArray(rating: number): number[] {
    return Array.from({ length: 5 }, (_, i) => i + 1)
  }
}
