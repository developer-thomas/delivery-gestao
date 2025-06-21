import { Component } from '@angular/core';

@Component({
  selector: 'app-documents-tab',
  standalone: true,
  imports: [],
  templateUrl: './documents-tab.component.html',
  styleUrl: './documents-tab.component.scss'
})
export class DocumentsTabComponent {
  documents = [
    {
      id: 1,
      image: "assets/mock/document-1.jpg",
      alt: "Documento 1",
    },
    {
      id: 2,
      image: "assets/mock/document-2.jpg",
      alt: "Documento 2",
    },
    {
      id: 3,
      image: "assets/mock/document-3.jpg",
      alt: "Documento 3",
    },
  ]

  onAccept(): void {
    console.log("Documentação aceita")
    // Implement accept logic here
  }

  onReject(): void {
    console.log("Documentação recusada")
    // Implement reject logic here
  }
}
