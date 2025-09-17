import { computed, Injectable, signal } from '@angular/core';
import { Countries } from '../models/countries.model';

export interface State {
  countries: Countries[];

}

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private _status = signal<State>({ countries: [] }); // Default values
  status = computed(() => this._status());

  clearTasks() {
    this._status.set({...this.status(), countries: []}); // clears the tasks
  }

  updateCountriesTable(updatedCountries: Countries[]) {
    this.clearTasks();
    this._status.set({...this.status(), countries: updatedCountries });
  }

}
