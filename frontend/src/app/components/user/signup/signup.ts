import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { BackendService } from '../../../services/backend';
import { LocalService } from '../../../services/local';
import { StateService } from '../../../services/state';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-signup',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,
    MatOptionModule,
    MatSelectModule
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class SignupComponent {
  private router = inject(Router);
  private backend = inject(BackendService);
  private status = inject(StateService);
  private snackbar = inject(MatSnackBar);
  private local = inject(LocalService);

  // SIGNAl
  countries = computed(() => this.status.status().countries);

  name_: string = '';
  last_name: string = '';
  country_id: number = 0;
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
    this.country_id = 0;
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
      this.country_id,
      this.personal_id,
      this.phone,
      this.email,
      this.password_
    ).subscribe(x => {
      //console.log(`User: ${JSON.stringify(x)}`);

      //this.clearData();

      switch (x.status) {
        case 1:
          this.openSnackbar("ERROR!");
          break;

        case 2:
          this.openSnackbar(x.message); // Signup failed
          break;

        default:

          /* Authenticate User */
          this.backend.authUser(this.email, this.password_).subscribe(x => {
            //console.log(`User: ${JSON.stringify(y)}`);

            /* if data is not null, then it logs in and goes to /menu/ */
            if (x.data != null) {
              let user_id = x.data[0].id;
              let email = x.data[0].correo;
              this.local.setCurrentUser(user_id, email);

              this.backend.getUserInformation(user_id).subscribe(x => {
                //console.log(`User Info: ${JSON.stringify(x)}`);

                switch (x.status) {
                  case 1:
                    console.log("ERROR! Users couldn't be retrieved");
                    this.local.deleteData();
                    //console.log(x);
                    break;

                  case 2:
                    //console.log(x); // No users
                    this.local.deleteData();
                    break;

                  default:
                    //console.log(x); // Success

                    if (x.data != null) {
                      let user_role = x.data[0].rol;
                      let admin_view = (user_role == 1) ? true : false;
                      let settings = JSON.stringify({ "admin_view": admin_view, "user_role": user_role });
                      this.local.setLocalData("settings", settings);

                      this.openSnackbar("Signup successful!"); // Success
                      this.goTo('menu');
                    }
                    break;
                }

              });

            }
          });

          break;
      }

    });

  }

}
