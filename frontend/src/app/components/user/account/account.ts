import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { Router } from '@angular/router';
//import { BackendService } from '../../services/backend.service';
import { MatSnackBar } from '@angular/material/snack-bar';
//import { SessionService } from '../../services/session.service';
//import { Users } from '../../models/users.model';
import { DatePipe } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ToolbarComponent } from '../../toolbar/toolbar';

@Component({
  selector: 'app-account',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,
    MatDialogModule,
    ToolbarComponent
  ],
  templateUrl: './account.html',
  styleUrl: './account.scss',
})
export class AccountComponent {
  private router = inject(Router);
  //private backend = inject(BackendService);
  private snackbar = inject(MatSnackBar);
  //private session = inject(SessionService);
  private dialog = inject(MatDialog);

  readonly passwordFieldStatus = signal(false); // Default: Not visible

  email: string = '';
  password_: string = '';
  name_: string = '';
  date_of_birth: string = '2025-06-11';
  sex: string = '';
  dialogData = { title: '', message: '', function: 0 };

  ngOnInit(): void {
    // Get User
    /*
    this.backend.retrieveUser(this.getData()).subscribe((y) => {
      this.clearData();

      // if data is not null, then the data can be used
      if (y.data != null) {
        this.email = y.data[0].email;
        this.name_ = y.data[0].name_ != null ? y.data[0].name_ : '';

        let date = new DatePipe('en-US').transform(
          y.data[0].date_of_birth,
          'yyyy-MM-dd'
        );
        this.date_of_birth = date != null ? date : '';

        this.sex = y.data[0].sex != null ? y.data[0].sex : '';
      }
    });
    */
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  openSnackbar(message: string) {
    this.snackbar.open(message, 'OK');
  }

  openSnackbarTimed(message: string, duration: number) {
    this.snackbar.open(message, 'OK', { duration: duration * 1000 }); // duration in ms
  }

  isAuthenticated() {
    //return this.session.isAuthenticated();
    return true;
  }

  getUserID() {
    /*const data = this.session.getSession();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
    */
  }

  getData() {
    /*const data = this.session.getSession();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json;
    */
  }

  clearData() {
    this.email = '';
    this.password_ = '';
    this.name_ = '';
    this.date_of_birth = '';
    this.sex = '';
    //console.log("login credentials have been cleared");
  }

  createUser() {
    /*
    let user = new Users(
      0,
      this.email,
      this.password_,
      this.name_ != '' ? this.name_ : null,
      this.date_of_birth != '' ? this.date_of_birth : null,
      this.sex != '' ? this.sex : null
    );

    this.backend.createUser(user).subscribe((x) => {
      //console.log(`User: ${JSON.stringify(x)}`);

      if (x.status != 0) {
        this.openSnackbar('ERROR!');
      } else {
        this.openSnackbar(x.message); //  User created

        // Authenticate User
        this.backend.authUser(this.email, this.password_).subscribe((y) => {
          this.clearData();

          // if data is not null, then it logs in and goes to /tasks_view/
          if (y.data != null) {
            let user_id = y.data[0].user_id;
            let email = y.data[0].email;
            this.session.setSession(user_id, email);
            this.goTo('tasks-view');
          }
        });
      }
    });
    */
  }

  updateInformation(): void {
    /*
    let data = {
      name_: this.name_ != '' ? this.name_ : null,
      date_of_birth: this.date_of_birth != '' ? this.date_of_birth : null,
      sex: this.sex != '' ? this.sex : null,
      user_id: this.getUserID(),
    };

    // Update Information
    this.backend.updateInformation(JSON.stringify(data)).subscribe((x) => {
      console.log(x);

      if (x.status != 0) {
        this.openSnackbar('ERROR!');
      } else {
        this.openSnackbarTimed(x.message, 2); // Information updated
      }
    });
    */
  }

  updateLoginInformation(): void {
    /*
    let data = {
      email: this.email,
      password_: this.password_,
      user_id: this.getUserID(),
    };

    // Update Information
    this.backend.updateLogin(JSON.stringify(data)).subscribe((x) => {
      // console.log(x);

      if (x.status != 0) {
        this.openSnackbar('ERROR!');
      } else {
        this.openSnackbarTimed(x.message, 2); // Login information updated

        this.session.setSession(this.getUserID(), this.email); // Updating the session information in local storage
        this.password_ = ''; // Clears the password
      }
    });
    */
  }

  deleteAccount(): void {
    /*
    let data = { user_id: this.getUserID() };

    // Deleting tasks
    this.backend.deleteTasks(JSON.stringify(data)).subscribe((x) => {
      // console.log(x);

      if (x.status != 0) {
        this.openSnackbar('ERROR!');
      } else {
        this.openSnackbarTimed(x.message, 2); // Tasks successfully deleted

        // Deleting account
        this.backend.deleteAccount(JSON.stringify(data)).subscribe((x) => {
          // console.log(x);

          if (x.status != 0) {
            this.openSnackbar('ERROR!');
          } else {
            this.openSnackbar(x.message); // Account successfully deleted
            this.session.endSession();
            this.goTo('login');
          }
        });
      }
    });
    */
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

  changePasswordFieldStatus() {
    this.passwordFieldStatus.set(!this.passwordFieldStatus());
  }
}
