import { Component, inject, signal } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { LocalService } from '../../../services/local';
import { BackendService } from '../../../services/backend';

@Component({
  selector: 'app-login',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  private router = inject(Router);
  private backend = inject(BackendService);
  private snackbar = inject(MatSnackBar);
  private local = inject(LocalService);

  readonly passwordFieldStatus = signal(false); // Default: Not visible

  email: string = "";
  password_: string = "";

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  openSnackbar(message: string) {
    this.snackbar.open(message, "OK");
  }

  openSnackbarTimed(message: string, duration: number) {
    this.snackbar.open(message, "OK", { duration: duration * 1000 }); // duration in ms
  }

  clearData() {
    this.email = "";
    this.password_ = "";
    //console.log("login credentials have been cleared");
  }

  authUser() {
    
    this.backend.authUser(this.email, this.password_).subscribe(x => {
      //console.log(`User: ${JSON.stringify(x)}`);

      this.clearData();

      switch (x.status) {
        case 1:
          this.openSnackbar("ERROR!");
          break;

        case 2:
          this.openSnackbar(x.message); // Login failed
          break;

        default:
          this.openSnackbarTimed(x.message, 5); // Success
          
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

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  changePasswordFieldStatus() {
    this.passwordFieldStatus.set(!this.passwordFieldStatus());
  }

}
