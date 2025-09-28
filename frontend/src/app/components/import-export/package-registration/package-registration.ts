import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LocalService } from '../../../services/local';
import { ToolbarComponent } from '../../toolbar/toolbar';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-package-registration',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,
    MatOptionModule,
    MatSelectModule,
    ToolbarComponent,
    MatCardModule
  ],
  templateUrl: './package-registration.html',
  styleUrl: './package-registration.scss'
})
export class PackageRegistrationComponent {
  private router = inject(Router);
  private backend = inject(BackendService);
  private status = inject(StateService);
  private snackbar = inject(MatSnackBar);
  private local = inject(LocalService);

  // SIGNAl
  countries = computed(() => this.status.status().countries);

  name_: string = '';
  last_name: string = '';
  country_origin: number = 0;
  country_destination: number = 0;
  personal_id: number = 0;

  phone: number = 0;
  email: string = '';
  password_: string = '';

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  openSnackbar(message: string) {
    this.snackbar.open(message, 'OK');
  }

  ngOnInit(): void {

    this.backend.getCountries().subscribe(x => {
      //console.log(`Countries: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! Countries couldn't be retrieved");
          //console.log(x);
          //this.status.clearCountriesTable(); // Clear
          break;

        case 2:
          //console.log(x); // No countries
          //this.status.clearCountriesTable(); // Clear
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

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  clearData() {
    this.name_ = '';
    this.last_name = '';
    this.country_origin = 0;
    this.country_destination = 0;
    this.personal_id = 0;

    this.phone = 0;
    this.email = '';
    this.password_ = '';
    //console.log("login credentials have been cleared");
  }

  createUser() {

    this.backend.signupUser(
      this.name_,
      this.last_name,
      this.country_origin,
      this.personal_id,
      this.phone,
      this.email,
      this.password_
    ).subscribe(x => {
      //console.log(`User: ${JSON.stringify(x)}`);

      this.clearData();

      switch (x.status) {
        case 1:
          this.openSnackbar("ERROR!");
          break;

        case 2:
          this.openSnackbar(x.message); // Signup failed
          break;

        default:
          this.openSnackbar(x.message); // Success

          if (x.data != null) {
            let user_id = x.data[0].id;
            let email = x.data[0].correo;
            this.local.setCurrentUser(user_id, email);
            this.goTo('overview');
          }

          break;
      }

    });

  }

}