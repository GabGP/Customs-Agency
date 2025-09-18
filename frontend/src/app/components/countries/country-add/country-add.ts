import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';

@Component({
  selector: 'app-country-add',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatSelectModule
  ],
  templateUrl: './country-add.html',
  styleUrl: './country-add.scss'
})
export class CountryAdd {
  private backend = inject(BackendService);
  private status = inject(StateService);

  // Table Attributes

  country_name = "";
  iso_code = "";

  resetAttributes() {
    this.country_name = "";
    this.iso_code = "";
  }

  // Form Actions

  addingCountry = false;

  enterCountryForm() {
    this.addingCountry = true;
  }

  exitCountryForm() {
    this.addingCountry = false;
    this.resetAttributes();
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

  addNewCountry(new_country_name: string, new_iso_code: string) {

    this.backend.addCountry(new_country_name, new_iso_code).subscribe(x => {

      if (x.status != 0) {
        console.log("ERROR! Country couldn't be added");

      } else {
        // Success!
        this.refreshTable();
        this.resetAttributes();
      }

    });

    this.exitCountryForm();

  }

}
