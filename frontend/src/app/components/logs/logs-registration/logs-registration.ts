import { Component, computed, inject, signal } from '@angular/core';
import { ConfirmationDialog } from '../../../dialogs/confirmation-dialog/confirmation-dialog';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { LocalService } from '../../../services/local';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DatePipe } from '@angular/common';
import { MatTooltip } from "@angular/material/tooltip";

@Component({
  selector: 'app-logs-registration',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDialogModule,
    MatCardModule,
    MatTooltip
],
  templateUrl: './logs-registration.html',
  styleUrl: './logs-registration.scss'
})
export class LogsRegistrationComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private local = inject(LocalService);
  private snackbar = inject(MatSnackBar);


  // SIGNAl
  adminView = computed(() => this.status.status().adminView);
  logs = signal([]);
  logID = signal(0);
  logMessage = signal("");

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  // Table Attributes
  displayedColumns = ['log_id', 'origin_ip', 'destination_ip', 'action', 'type', 'time', 'view_message'];
  

  openSnackbar(message: string) {
    this.snackbar.open(message, 'OK');
  }

  ngOnInit(): void {

    this.backend.getLogsRegistration().subscribe({
      next: x => {

        if (x.data != undefined) {
          this.logs.set(x.data)

        }
      },
      error: err => this.openSnackbar(JSON.stringify(err))
    })

  }

  refreshTable() {

    this.backend.getLogsRegistration().subscribe({
      next: x => {

        if (x.data != undefined) {
          this.logs.set(x.data)

        }
      },
      error: err => this.openSnackbar(JSON.stringify(err))
    })

  }

  viewLogMessage(log_id: number, log_message: string, template: any) {

    this.logID.set(log_id);
    this.logMessage.set(log_message);

    this.dialog.open(template);

  }

  formatTime(time: string) {
    let date = new DatePipe('en-US').transform(
      time,
      'dd.MM.yyyy HH:mm:ss'
    );

    return date;
  }
}
