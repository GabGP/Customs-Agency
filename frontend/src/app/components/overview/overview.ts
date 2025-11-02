import { Component, computed, effect, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { LocalService } from '../../services/local';
import { StateService } from '../../services/state';
import { BackendService } from '../../services/backend';

@Component({
  selector: 'app-overview',
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class OverviewComponent {
  private backend = inject(BackendService);
  private router = inject(Router);
  private local = inject(LocalService);
  private status = inject(StateService);

  // SIGNAL
  adminView = computed(() => this.status.status().adminView);
  pendingServices = signal(0);

  ngOnInit() {

    if (this.adminView()) {

      this.backend.getServicesCountAdmin().subscribe(x => {

        if (x.data != null) {
          this.pendingServices.set(x.data);
        }

      });

    } else {

      this.backend.getUserInformation(this.getUserID()).subscribe(x => {

        if (x.data != null) {
          let documentID = x.data[0].documento_id;

          this.backend.getServicesCount(documentID).subscribe(x => {

            if (x.data != null) {
              this.pendingServices.set(x.data);
            }

          });
        }
      });

    }

  }

  constructor() {
    effect(() => {

      if (this.adminView()) {

      this.backend.getServicesCountAdmin().subscribe(x => {

        if (x.data != null) {
          this.pendingServices.set(x.data);
        }

      });

    } else {

      this.backend.getUserInformation(this.getUserID()).subscribe(x => {

        if (x.data != null) {
          let documentID = x.data[0].documento_id;

          this.backend.getServicesCount(documentID).subscribe(x => {

            if (x.data != null) {
              this.pendingServices.set(x.data);
            }

          });
        }
      });

    }
      
    });
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

}
