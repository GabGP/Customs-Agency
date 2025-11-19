import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { LocalService } from '../../../services/local';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltip } from '@angular/material/tooltip';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-logs-information',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDialogModule,
    MatCardModule
  ],
  templateUrl: './logs-information.html',
  styleUrl: './logs-information.scss'
})
export class LogsInformationComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private local = inject(LocalService);
  private snackbar = inject(MatSnackBar);


  // SIGNAl
  adminView = computed(() => this.status.status().adminView);
  table = signal([]);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  // Table Attributes
  displayedColumns = ['role', 'ip'];


  openSnackbar(message: string) {
    this.snackbar.open(message, 'OK');
  }

  ngOnInit(): void {

    this.backend.getRoleIP().subscribe({
      next: x => {

        if (x.data != undefined) {
          this.table.set(x.data)

        }
      },
      error: err => this.openSnackbar(JSON.stringify(err))
    })

  }

  refreshTable() {

    this.backend.getRoleIP().subscribe({
      next: x => {

        if (x.data != undefined) {
          this.table.set(x.data)

        }
      },
      error: err => this.openSnackbar(JSON.stringify(err))
    })

  }

}
