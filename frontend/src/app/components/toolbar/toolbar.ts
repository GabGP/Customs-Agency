import { Component, computed, DestroyRef, inject, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { StateService } from '../../services/state';
import { LocalService } from '../../services/local';

@Component({
  selector: 'app-toolbar',
  imports: [MatIconModule, MatButtonModule, MatMenuModule, MatTooltipModule],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss'
})
export class ToolbarComponent {
  private status = inject(StateService);
  private router = inject(Router);
  private local = inject(LocalService);
  private destroyRef = inject(DestroyRef);

  collapsed = input<boolean>(false);
  toggleCollapse = output<void>();

  adminView = computed(() => this.status.status().adminView);
  userRole = computed(() => this.status.status().userRole); // Admin == 1, Customer == 2
  pendingServices = computed(() => this.status.status().pendingServicesCount);

  currentUrl = signal(this.router.url);

  ngOnInit() {
    const settings = this.getSettings();
    this.status.updateUserRole(settings.user_role);
    this.status.updateAdminView(settings.admin_view);

    this.currentUrl.set(this.router.url);
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(e => this.currentUrl.set(e.urlAfterRedirects));
  }

  isActive(route: string, exact = false): boolean {
    const url = this.currentUrl().split('?')[0];
    if (exact) {
      return url === `/${route}`;
    }
    return url === `/${route}` || url.startsWith(`/${route}/`);
  }

  changeView() {
    const settings = this.getSettings();
    settings.admin_view = !this.adminView();
    this.status.updateAdminView(settings.admin_view);
    this.local.setLocalData('settings', JSON.stringify(settings));
  }

  getSettings() {
    const defaultSettings = JSON.stringify({ admin_view: false, user_role: 2 });
    const raw = this.local.getLocalData('settings');
    return JSON.parse(raw != null ? String(raw) : defaultSettings);
  }

  getEmail(): string {
    const data = this.local.getCurrentUser();
    const json = JSON.parse(data != null ? data : '{}');
    return json.email != undefined ? json.email : '';
  }

  getInitials(): string {
    const email = this.getEmail();
    if (!email) return 'CA';
    const localPart = email.split('@')[0] || 'CA';
    const parts = localPart.split(/[._-]+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return localPart.slice(0, 2).toUpperCase();
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const json = JSON.parse(data != null ? data : '{}');
    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  logout() {
    this.local.removeCurrentUser();
    this.local.removeLocalData('settings');
    this.status.clearCategoriesAPI();
    this.status.clearTransportAPI();
    this.status.clearCountriesTable();
    this.status.clearCurrPackagesTable();
    this.status.clearCurrServiceTable();
    this.status.clearServicesTable();
    this.status.clearStatesTable();
    this.status.updatePendingServicesCount(0);
    this.status.resetAdminView();
    this.status.resetUserRole();
    this.goTo('usr/login');
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }
}
