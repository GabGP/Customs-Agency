import { Component, inject } from '@angular/core';
import { ToolbarComponent } from "../toolbar/toolbar";
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-overview',
  imports: [ToolbarComponent, MatButtonModule, MatCardModule],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class OverviewComponent {
private router = inject(Router);
  
goTo(route: string) {
    this.router.navigateByUrl(route);
  }
}
