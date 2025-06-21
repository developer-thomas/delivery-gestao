import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cities',
  standalone: true,
  imports: [RouterModule],
  template: '<router-outlet />'
})
export class CitiesComponent {

}
