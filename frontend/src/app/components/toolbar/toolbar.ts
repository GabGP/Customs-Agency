import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';
import { StateService } from '../../services/state';
import { LocalService } from '../../services/local';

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

  // Signal
  adminView = computed(() => this.status.status().adminView);

  getEmail() {
    const data = this.local.getCurrentUser();
    const jsonString = (data != null)? data : "{}";
    const json = JSON.parse(jsonString);

    return (json.email != undefined)? json.email : "";
  }
    
  logout() {
    //this.status.logout();
    this.local.removeCurrentUser();
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  changeView() {
    this.status.updateAdminView(!this.adminView());
  } 

}
