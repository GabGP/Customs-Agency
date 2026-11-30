import { computed, inject, Injectable, signal } from '@angular/core';
import { Countries } from '../models/countries.model';
import { ImportExportStatus } from '../models/import_export_status.model';
import { LocalService } from './local';

export interface State {
  countries: Countries[];
  states: ImportExportStatus[];
  services: any[];
  currService: any;
  currPackages: any[];
  adminView: boolean;
  userRole: number;
  transportAPI: any[];
  categoriesAPI: any[];
  pendingServicesCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private local = inject(LocalService);
  private defaultSettings = JSON.stringify({ "admin_view": false, "user_role": 2 });
  private settings = JSON.parse((this.local.getLocalData("settings") != null)? String(this.local.getLocalData("settings")) : this.defaultSettings);

  private _status = signal<State>({
    countries: [],
    states: [],
    services: [],
    currService: {},
    currPackages: [],
    adminView: this.settings.admin_view,
    userRole: this.settings.user_role,
    transportAPI: [],
    categoriesAPI: [],
    pendingServicesCount: 0
  }); // Default values
  status = computed(() => this._status());

  // Countries

  clearCountriesTable() {
    this._status.set({ ...this.status(), countries: [] }); // clears the countries
  }

  updateCountriesTable(updatedCountries: Countries[]) {
    this.clearCountriesTable();
    this._status.set({ ...this.status(), countries: updatedCountries });
  }

  // Status

  clearStatesTable() {
    this._status.set({ ...this.status(), states: [] }); // clears the status
  }

  updateStatesTable(updatedStates: ImportExportStatus[]) {
    this.clearStatesTable();
    this._status.set({ ...this.status(), states: updatedStates });
  }

  // Services

  clearServicesTable() {
    this._status.set({ ...this.status(), services: [] }); // clears the services
  }

  updateServicesTable(updatedServices: any[]) {
    this.clearServicesTable();
    this._status.set({ ...this.status(), services: updatedServices });
  }

  // Current Service

  clearCurrServiceTable() {
    this._status.set({ ...this.status(), currService: {} }); // clears the current service
  }

  updateCurrServiceTable(updatedService: any) {
    this.clearCurrServiceTable();
    this._status.set({ ...this.status(), currService: updatedService });
  }

  // Current Packages

  clearCurrPackagesTable() {
    this._status.set({ ...this.status(), currPackages: [] }); // clears the current packages
  }

  updateCurrPackagesTable(updatedPackages: any[]) {
    this.clearCurrPackagesTable();
    this._status.set({ ...this.status(), currPackages: updatedPackages });
  }

  // Is it an admin?

  resetAdminView() {
    this._status.set({ ...this.status(), adminView: false }); // resets the current is it admin?
  }

  updateAdminView(updatedAdminView: boolean) {
    this._status.set({ ...this.status(), adminView: updatedAdminView });
  }

  // Define user role

  resetUserRole() {
    this._status.set({ ...this.status(), userRole: 2 }); // resets the user role
  }

  updateUserRole(updatedUserRole: number) {
    this._status.set({ ...this.status(), userRole: updatedUserRole });
  }

  // Transport API

  clearTransportAPI() {
    this._status.set({ ...this.status(), transportAPI: [] }); // clears the current transport API
  }

  updateTransportAPI(updatedTransportAPI: any[]) {
    this.clearTransportAPI();
    this._status.set({ ...this.status(), transportAPI: updatedTransportAPI });
  }

  // Categories API

  clearCategoriesAPI() {
    this._status.set({ ...this.status(), categoriesAPI: [] }); // clears the current transport API
  }

  updateCategoriesAPI(updatedCategoriesAPI: any[]) {
    this.clearCategoriesAPI();
    this._status.set({ ...this.status(), categoriesAPI: updatedCategoriesAPI });
  }

  updatePendingServicesCount(count: number) {
    this._status.set({ ...this.status(), pendingServicesCount: count });
  }

}
