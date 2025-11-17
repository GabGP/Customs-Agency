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

  // Signal
  adminView = computed(() => this.status.status().adminView);
  userRole = computed(() => this.status.status().userRole); // Admin == 1, Customer == 2

  ngOnInit() {
    let settings = this.getSettings();

    this.status.updateUserRole(settings.user_role);
    this.status.updateAdminView(settings.admin_view);
  }

  changeView() {
    let settings = this.getSettings();

    settings.admin_view = !this.adminView();

    this.status.updateAdminView(settings.admin_view);
    this.local.setLocalData("settings", JSON.stringify(settings));
  }

  getSettings() {
    let defaultSettings = JSON.stringify({ "admin_view": false, "user_role": 2 });
    let settings = JSON.parse((this.local.getLocalData("settings") != null) ? String(this.local.getLocalData("settings")) : defaultSettings);

    return settings;
  }

  getEmail() {
    const data = this.local.getCurrentUser();
    const jsonString = (data != null) ? data : "{}";
    const json = JSON.parse(jsonString);

    return (json.email != undefined) ? json.email : "";
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  logout() {
    this.local.removeCurrentUser();
    this.local.removeLocalData("settings");
    this.status.clearCategoriesAPI();
    this.status.clearTransportAPI();
    this.status.clearCountriesTable();
    this.status.clearCurrPackagesTable();
    this.status.clearCurrServiceTable();
    this.status.clearServicesTable();
    this.status.clearStatesTable();
    this.status.resetAdminView();
    this.status.resetUserRole();
    this.goTo("usr/login")
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

}