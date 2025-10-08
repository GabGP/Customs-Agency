import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { LocalService } from '../../services/local';
import { StateService } from '../../services/state';

@Component({
  selector: 'app-overview',
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class OverviewComponent {
  private router = inject(Router);
  private local = inject(LocalService);
  private status = inject(StateService);

  // SIGNAL
  adminView = computed(() => this.status.status().adminView);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

}
