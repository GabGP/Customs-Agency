import { ChangeDetectorRef, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LocalService } from '../../../services/local';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-account',
  imports: [
    MatOptionModule,
    MatSelectModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,
    MatDialogModule,
    MatCheckboxModule,
    MatCardModule
  ],
  templateUrl: './account.html',
  styleUrl: './account.scss',
})
export class AccountComponent {
  private router = inject(Router);
  private backend = inject(BackendService);
  private local = inject(LocalService);
  private dialog = inject(MatDialog);
  private snackbar = inject(MatSnackBar);
  private status = inject(StateService);
  private cdr = inject(ChangeDetectorRef);

  // SIGNAl
  countries = computed(() => this.status.status().countries);
  adminView = computed(() => this.status.status().adminView);
  role = computed(() => this.status.status().userRole);

  readonly passwordFieldStatus = signal(false); // Default: Not visible

  dialogData = { title: '', message: '', function: 0 };

  name_: string = '';
  last_name: string = '';
  country_id: number = 0;
  personal_id: number = 0;
  phone: number = 0;

  email: string = '';
  password_: string = '';

  accountDeletion = signal(false);

  ngOnInit(): void {

    this.accountDeletion.set(false);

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

    this.backend.getUserInformation(this.getUserID()).subscribe(x => {
      //console.log(`User: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! User couldn't be retrieved");
          //console.log(x);
          break;

        case 2:
          //console.log(x); // No User
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {

            this.name_ = x.data[0].nombre;
            this.last_name = x.data[0].apellido;
            this.country_id = x.data[0].pais;
            this.personal_id = x.data[0].documento_id;
            this.phone = x.data[0].telefono;
            this.email = x.data[0].correo;
            this.cdr.markForCheck();

          }
          break;
      }


    });

  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  openSnackbar(message: string) {
    this.snackbar.open(message, 'OK');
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

  changeDeleteButton() {
    this.accountDeletion.set(!this.accountDeletion());
  }

  togglePasswordVisibility() {
    this.passwordFieldStatus.set(!this.passwordFieldStatus());
  }

  getInitials(): string {
    const first = (this.name_ || '').trim()[0] || '';
    const last = (this.last_name || '').trim()[0] || '';
    if (first || last) return (first + last).toUpperCase();
    return (this.email || 'CA').slice(0, 2).toUpperCase();
  }

  checkNotEmptyUser() {
    let result = true;

    if ((this.name_ == '') || (this.last_name == '') || (this.country_id == 0) || (this.phone == 0)) {
      result = false;
    }

    return result;
  }

  updateInformation(): void {

    let body = {
      "nombre": this.name_,
      "apellido": this.last_name,
      "pais": this.country_id,
      "telefono": this.phone,
      "id": this.getUserID()
    };

    if (this.checkNotEmptyUser()) {

      // Update User Information
      this.backend.updateUserInformation(body).subscribe((x) => {
        //console.log(x);

        if (x.status != 0) {
          this.openSnackbar('ERROR!');
        } else {
          this.openSnackbar(x.message); // Information Updated
        }
      });

    } else {

      this.openSnackbar("ERROR! Check your input. One or more fields are either empty or contain default values.");

    }

  }

  updateLoginInformation(): void {

    let body = {
      email: this.email,
      password_: this.password_,
      user_id: this.getUserID(),
    };

    if (this.email != '') {

      // Update Information
      this.backend.updateLoginInformation(body).subscribe((x) => {
        // console.log(x);

        if (x.status != 0) {
          this.openSnackbar('ERROR!');
        } else {
          this.local.setCurrentUser(this.getUserID(), this.email); // Updating the session information in local storage
          this.password_ = ''; // Clears the password

          this.openSnackbar("Login information updated! Please login again.");

          this.logout()
        }
      });

    } else {

      this.openSnackbar("ERROR! Check your input. One or more fields are either empty or contain default values.");

    }

  }

  logout() {
    this.local.removeCurrentUser();
    this.local.removeLocalData("settings");
    this.goTo("usr/login")
  }

  deleteAccount(): void {
    
    let body = { "id": this.getUserID() };

    // Deleting tasks
    this.backend.deleteAccount(body).subscribe((x) => {
      console.log(x);

      if (x.status != 0) {
        this.openSnackbar('ERROR!');
      } else {
        this.openSnackbar(x.message); // Account successfully deleted
        this.logout();
      }
    });
    
  }

  openDialog(key: number, template: any) {
    switch (key) {
      case 0:
        // Update information
        this.dialogData.title = 'Update Information';
        this.dialogData.message = 'Are you sure you want to make this change?';
        this.dialogData.function = key;
        break;
      case 1:
        // Update login information
        this.dialogData.title = 'Update Login Information';
        this.dialogData.message = 'Are you sure you want to make this change?';
        this.dialogData.function = key;
        break;
      case 2:
        // Delete account
        this.dialogData.title = 'Delete My Account';
        this.dialogData.message =
          'Deleting your account will also permanently delete all your data.\n\n' +
          'Are you sure you want to do this?';
        this.dialogData.function = key;
        break;
    }
    this.dialog.open(template);
  }

}
