import { Component, computed, effect, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from "@angular/forms";
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmationDialog } from '../../../dialogs/confirmation-dialog/confirmation-dialog';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';
import { LocalService } from '../../../services/local';

@Component({
  selector: 'app-package-deleted',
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
  templateUrl: './package-deleted.html',
  styleUrl: './package-deleted.scss'
})
export class PackageDeletedComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private local = inject(LocalService);

  // SIGNAl
  adminView = computed(() => this.status.status().adminView);

  deletedPackages = signal([]);

  package = {
    "tracking_number": "",
    "descripcion": "",
    "categoria": 0,
    "unidades": 0,
    "peso_kg": 0,
    "volumen_m3": 0,
    "precio_cont_usd": 0
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  // Table Attributes
  displayedColumns = ['id', 'tracking_number', 'descripcion', 'view'];

  resetAttributes() {

  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  // View States

  onViewMode = false;
  packageToView: number | null = null;

  viewModeOn(status_id: number) {
    this.onViewMode = true;
    this.packageToView = status_id;
  }

  viewModeOff() {
    this.onViewMode = false;
    this.packageToView = null;
  }

  constructor() {

    effect(() => {

      this.deletedPackages.set([]);

      if (this.adminView()) {

        this.backend.getDeletedPackagesAdmin().subscribe(x => {

          if (x.data != null) {
            this.deletedPackages.set(x.data);
          }

        });

      } else {

        this.backend.getUserInformation(this.getUserID()).subscribe(x => {

          if (x.data != null) {
            let documentID = x.data[0].documento_id;

            this.backend.getDeletedPackages(documentID).subscribe(x => {
              if (x.data != null) {
                this.deletedPackages.set(x.data);
              }
            });
          }


        });

      }

    });
  }

  refreshTable() {

    this.deletedPackages.set([]);

    if (this.adminView()) {

      this.backend.getDeletedPackagesAdmin().subscribe(x => {

        if (x.data != null) {
          this.deletedPackages.set(x.data);
        }

      });

    } else {

      this.backend.getUserInformation(this.getUserID()).subscribe(x => {

        if (x.data != null) {
          let documentID = x.data[0].documento_id;

          this.backend.getDeletedPackages(documentID).subscribe(x => {

            if (x.data != null) {
              this.deletedPackages.set(x.data);
            }
            
          });
        }


      });

    }

  }

  updateStatus(new_status_id: number | null, new_description: string, old_status_id: number, old_description: string) {
    // If the new attribute is empty, then use the old value
    let status_id = (new_status_id == null) ? old_status_id : new_status_id;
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

    this.viewModeOff();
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