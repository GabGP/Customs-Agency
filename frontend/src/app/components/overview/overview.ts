import { Component, inject } from '@angular/core';
import { ToolbarComponent } from "../toolbar/toolbar";
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-overview',
  imports: [ToolbarComponent, MatButtonModule],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class OverviewComponent {
private router = inject(Router);
  
goTo(route: string) {
    this.router.navigateByUrl(route);
  }
}
