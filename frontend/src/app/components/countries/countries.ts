import { Component, computed, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BackendService } from '../../services/backend';
import { StateService } from '../../services/state';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from "@angular/forms";
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmationDialog } from '../../dialogs/confirmation-dialog/confirmation-dialog';
import { CountryAdd } from "./country-add/country-add";
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { LocalService } from '../../services/local';

@Component({
  selector: 'app-countries',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDialogModule,
    MatCardModule,
    CountryAdd
],
  templateUrl: './countries.html',
  styleUrl: './countries.scss'
})
export class CountriesComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private local = inject(LocalService);

  // SIGNAl
  countries = computed(() => this.status.status().countries);
  adminView = computed(() => this.status.status().adminView);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  // Table Attributes
  displayedColumns = ['code_iso', 'name', 'edit', 'delete'];
  country_name: string = "";
  iso_code: string = "";

  resetAttributes() {
    this.country_name = "";
    this.iso_code = "";
  }

  // Edit States
  
  onEditMode = false;
  countryToEdit: number | null = null;

  editModeOn(country_id: number) {
    this.onEditMode = true;
    this.countryToEdit = country_id;
  }

  editModeOff() {
    this.onEditMode = false;
    this.countryToEdit = null;
  }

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
          //console.log(x); // No countries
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

  updateCountry(country_id: number, new_country_name: string, new_iso_code: string, old_country_name: string, old_iso_code: string) {
    // If the new attribute is empty, then use the old string
    let country_name = (new_country_name == '') ? old_country_name : new_country_name;
    let iso_code = (new_iso_code == '') ? old_iso_code : new_iso_code;

    const dialogRef = this.dialog.open(ConfirmationDialog);

    dialogRef.afterClosed().subscribe(dialogResult => {

      if (dialogResult == true) {
        // If any new attribute contains a non-empty string, then there has to be an update.
        if (new_country_name != '' || new_iso_code != '') {

          this.backend.updateCountry(country_id, country_name, iso_code).subscribe(x => {
            //console.log(`Tasks: ${JSON.stringify(x)}`);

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

      }
    });

    this.editModeOff();
    this.resetAttributes();

  }

  deleteCountry(country_id: number) {
    const dialogRef = this.dialog.open(ConfirmationDialog);

    dialogRef.afterClosed().subscribe(dialogResult => {

      if (dialogResult == true) {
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

    });

  }

}
