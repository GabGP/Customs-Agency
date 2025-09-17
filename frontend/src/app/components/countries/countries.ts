import { Component, computed, inject } from '@angular/core';
import { ToolbarComponent } from '../toolbar/toolbar';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BackendService } from '../../services/backend';
import { StateService } from '../../services/state';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-countries',
  imports: [ToolbarComponent, MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, FormsModule],
  templateUrl: './countries.html',
  styleUrl: './countries.scss'
})
export class CountriesComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);

  // SIGNAl
  countries = computed(() => this.status.status().countries);

  country_name: string = "";
  iso_code: string = "";
  onEditMode = false;
  countryOnEdit: number | null = null;
  displayedColumns = ['code_iso', 'name', 'edit', 'delete'];

  ngOnInit(): void {

    this.backend.getCountries().subscribe(x => {
      //console.log(`Countries: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! Countries couldn't be retrieved");
          //console.log(x);
          this.status.clearCountriesTable(); // Clear
          break;

        case 2:
          //console.log(x); // No tasks
          this.status.clearCountriesTable(); // Clear
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateCountriesTable(x.data);
          }
          break;
      }

    });

  }

  refreshTable() {

    this.backend.getCountries().subscribe(x => {
      //console.log(`Tasks: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! Countries couldn't be retrieved");
          //console.log(x);
          this.status.clearCountriesTable(); // Clear
          break;

        case 2:
          //console.log(x); // No tasks
          this.status.clearCountriesTable(); // Clear
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateCountriesTable(x.data);
          }
          break;
      }

    });

  }

  updateCountry(country_id: number, country_name: string, iso_code: string) {
    this.editModeOff();

    this.backend.updateCountry(country_id, country_name, iso_code).subscribe(x => {
      //console.log(`Tasks: ${JSON.stringify(x)}`);
      this.clearAttributes();

      switch (x.status) {
        case 1:
          console.log("ERROR! The country couldn't be updated.");
          //console.log(x);
          break;

        default:
          //console.log(x); // Success
          this.refreshTable();
          break;
      }

    });

  }

  deleteCountry(country_id: number) {
    this.backend.deleteCountry(country_id).subscribe(x => {
      //console.log(`Tasks: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! The country couldn't be deleted.");
          //console.log(x);
          break;

        default:
          //console.log(x); // Success
          this.refreshTable();
          break;
      }

    });
  }

  clearAttributes() {
    this.country_name = "";
    this.iso_code = "";
  }

  editModeOn(country_id: number) {
    this.onEditMode = true;
    this.countryOnEdit = country_id;
  }

  editModeOff() {
    this.onEditMode = false;
    this.countryOnEdit = null;
  }

}
