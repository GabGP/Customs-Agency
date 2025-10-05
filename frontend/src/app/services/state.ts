import { computed, Injectable, signal } from '@angular/core';
import { Countries } from '../models/countries.model';
import { ImportExportStatus } from '../models/import_export_status.model';

export interface State {
  countries: Countries[];
  states: ImportExportStatus[];
  services: any[];

}

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private _status = signal<State>({ countries: [], states: [], services: [] }); // Default values
  status = computed(() => this._status());

  // Countries

  clearCountriesTable() {
    this._status.set({...this.status(), countries: []}); // clears the countries
  }

  updateCountriesTable(updatedCountries: Countries[]) {
    this.clearCountriesTable();
    this._status.set({...this.status(), countries: updatedCountries });
  }

  // Status

  clearStatesTable() {
    this._status.set({...this.status(), states: []}); // clears the countries
  }

  updateStatesTable(updatedStates: ImportExportStatus[]) {
    this.clearStatesTable();
    this._status.set({...this.status(), states: updatedStates });
  }

  // Services

  clearServicesTable() {
    this._status.set({...this.status(), states: []}); // clears the countries
  }

  updateServicesTable(updatedServices: any[]) {
    this.clearServicesTable();
    this._status.set({...this.status(), services: updatedServices });
  }

}
