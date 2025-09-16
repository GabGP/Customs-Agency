import { Component, inject } from '@angular/core';
import { Toolbar } from "../toolbar/toolbar";
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-overview',
  imports: [Toolbar, MatButtonModule],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class Overview {
private router = inject(Router);
  
goTo(route: string) {
    this.router.navigateByUrl(route);
  }
}
