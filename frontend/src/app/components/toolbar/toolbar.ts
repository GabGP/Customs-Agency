import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';
import { StateService } from '../../services/state';
import { LocalService } from '../../services/local';
import { BackendService } from '../../services/backend';

@Component({
  selector: 'app-toolbar',
  imports: [MatIconModule, MatButtonModule, MatMenuModule],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss'
})
export class ToolbarComponent {
  private status = inject(StateService);
  private router = inject(Router);
  private local = inject(LocalService);
  private backend = inject(BackendService);

  // Signal
  adminView = computed(() => this.status.status().adminView);
  userRole = computed(() => this.status.status().userRole); // Admin == 1, Customer == 2

  getEmail() {
    const data = this.local.getCurrentUser();
    const jsonString = (data != null)? data : "{}";
    const json = JSON.parse(jsonString);

    return (json.email != undefined)? json.email : "";
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }
    
  logout() {
    this.local.removeCurrentUser();
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  changeView() {
    this.status.updateAdminView(!this.adminView());
  } 

  ngOnInit(): void {

    this.backend.getUserInformation(this.getUserID()).subscribe(x => {
      //console.log(`User Info: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! Users couldn't be retrieved");
          //console.log(x);
          break;

        case 2:
          //console.log(x); // No users
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateUserRole(x.data[0].rol)

            if (this.userRole() == 1) {
              this.status.updateAdminView(true);

            } else {
              this.status.updateAdminView(false);
            }
          }
          break;
      }

    });

  }

}