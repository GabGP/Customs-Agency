import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';
//import { BackendService } from '../../services/backend.service';
//import { Users } from '../../models/users.model';
import { MatSnackBar } from '@angular/material/snack-bar';
//import { StateService } from '../../services/state.service';
import { MatIconModule } from '@angular/material/icon';
//import { SessionService } from '../../services/session.service';

@Component({
  selector: 'app-signup',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class SignupComponent {
  private router = inject(Router);
  //private backend = inject(BackendService);
  private snackbar = inject(MatSnackBar);
  //private session = inject(SessionService);

  readonly passwordFieldStatus = signal(false); // Default: Not visible

  name_: string = '';
  last_name: string = '';
  country: string = '';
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

  isAuthenticated() {
    //return this.session.isAuthenticated();
    return true;
  }

  getUserID() {
    //const data = this.session.getSession();
    //const jsonString = data != null ? data : '{}';
    //const json = JSON.parse(jsonString);

    //return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  clearData() {
    this.name_ = '';
    this.last_name = '';
    this.country = '';
    this.personal_id = 0;

    this.phone = 0;
    this.email = '';
    this.password_ = '';
    //console.log("login credentials have been cleared");
  }

  createUser() {
  }

  changePasswordFieldStatus() {
    this.passwordFieldStatus.set(!this.passwordFieldStatus());
  }
}
