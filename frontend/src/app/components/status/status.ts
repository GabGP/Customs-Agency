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
import { MatCardModule } from '@angular/material/card';
import { StatusAdd } from './status-add/status-add';
import { Router } from '@angular/router';
import { LocalService } from '../../services/local';

@Component({
  selector: 'app-status',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDialogModule,
    MatCardModule,
    StatusAdd
],
  templateUrl: './status.html',
  styleUrl: './status.scss'
})
export class StatusComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private local = inject(LocalService);

  // SIGNAl
  states = computed(() => this.status.status().states);
  adminView = computed(() => this.status.status().adminView);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  // Table Attributes
  displayedColumns = ['code', 'status', 'edit', 'delete'];
  status_id: number | null = null;
  description: string = "";

  resetAttributes() {
    this.status_id = null;
    this.description = "";
  }

  // Edit States
  
  onEditMode = false;
  statusToEdit: number | null = null;

  editModeOn(status_id: number) {
    this.onEditMode = true;
    this.statusToEdit = status_id;
  }

  editModeOff() {
    this.onEditMode = false;
    this.statusToEdit = null;
  }

  ngOnInit(): void {

    this.backend.getStates().subscribe(x => {
      //console.log(`States: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! States couldn't be retrieved");
          //console.log(x);
          this.status.clearStatesTable(); // Clear
          break;

        case 2:
          //console.log(x); // No states
          this.status.clearStatesTable(); // Clear
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateStatesTable(x.data);
          }
          break;
      }

    });

  }

  refreshTable() {

    this.backend.getStates().subscribe(x => {
      //console.log(`Status: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! States couldn't be retrieved");
          //console.log(x);
          this.status.clearStatesTable(); // Clear
          break;

        case 2:
          //console.log(x); // No tasks
          this.status.clearStatesTable(); // Clear
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateStatesTable(x.data);
          }
          break;
      }

    });

  }

  updateStatus(new_status_id: number | null, new_description: string, old_status_id: number, old_description: string) {
    // If the new attribute is empty, then use the old value
    let status_id = (new_status_id == null) ?  old_status_id : new_status_id;
    let description = (new_description == '') ? old_description : new_description;

    const dialogRef = this.dialog.open(ConfirmationDialog);

    dialogRef.afterClosed().subscribe(dialogResult => {

      if (dialogResult == true) {
        // If any new attribute contains a non-empty value, then there has to be an update.
        if (new_status_id != 0 || new_description != '') {

          this.backend.updateStatus(status_id, description, old_status_id).subscribe(x => {
            //console.log(`Status: ${JSON.stringify(x)}`);

            switch (x.status) {
              case 1:
                console.log("ERROR! The status couldn't be updated.");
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

  deleteStatus(country_id: number) {
    const dialogRef = this.dialog.open(ConfirmationDialog);

    dialogRef.afterClosed().subscribe(dialogResult => {

      if (dialogResult == true) {
        this.backend.deleteStatus(country_id).subscribe(x => {
          //console.log(`Tasks: ${JSON.stringify(x)}`);

          switch (x.status) {
            case 1:
              console.log("ERROR! The status couldn't be deleted.");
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