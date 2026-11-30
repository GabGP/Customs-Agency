import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { StateService } from '../../../services/state';
import { Router } from '@angular/router';
import { LocalService } from '../../../services/local';

@Component({
  selector: 'app-service-information',
  imports: [MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './service-information.html',
  styleUrl: './service-information.scss'
})
export class ServiceInformationComponent {
  private status = inject(StateService);
  private router = inject(Router);
  private local = inject(LocalService);

  adminView = computed(() => this.status.status().adminView);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }
}
