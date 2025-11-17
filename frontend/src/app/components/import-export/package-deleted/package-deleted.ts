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
import { MatTooltip } from "@angular/material/tooltip";
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSnackBar } from '@angular/material/snack-bar';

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
    MatCardModule,
    MatExpansionModule,
    MatTooltip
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
  private snackbar = inject(MatSnackBar);

  // SIGNAl
  adminView = computed(() => this.status.status().adminView);
  transportAPI = computed(() => this.status.status().transportAPI);
  categoriesAPI = computed(() => this.status.status().categoriesAPI);

  deletedPackages = signal<any>([]);
  timeout = signal(false);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  openSnackbar(message: string) {
    this.snackbar.open(message, 'OK');
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  constructor() {

    effect(() => {

      this.deletedPackages.set([]);

      this.backend.getTransports_FR().subscribe({

        next: x => {
          //console.log(`Transports: ${JSON.stringify(x)}`);

          if (x != null) {
            //console.log(x);
            this.status.updateTransportAPI(x);
            this.backend.updateTransportsFallback(x).subscribe();

          } else {
            console.log("ERROR! Mode of transport couldn't be retrieved");
          }

        },

        error: err => {

          this.backend.getTransports_BE().subscribe({

            next: x => {
              //console.log(`Transports: ${JSON.stringify(x)}`);

              if (x != null) {
                //console.log(x);
                this.status.updateTransportAPI(x);
                this.backend.updateTransportsFallback(x).subscribe();

              } else {
                console.log("ERROR! Mode of transport couldn't be retrieved");
              }

            },

            error: err => {
              this.timeout.set(true);

              this.backend.getTransportsFallback().subscribe({
                next: x => {

                  if (x.data != null) {
                    let body = x.data;
                    this.status.updateTransportAPI(body);

                  }

                  console.log(err.message + " while requesting transport API");

                },
                error: err => err
              });

            }

          });

        }

      });

      this.backend.getCategories_FR().subscribe({

        next: x => {
          //console.log(`Categories: ${JSON.stringify(x)}`);

          if (x != null) {
            //console.log(x);
            this.status.updateCategoriesAPI(x);
            this.backend.updateCategoriesFallback(x).subscribe();

          } else {
            console.log("ERROR! Categories couldn't be retrieved");
          }

        },

        error: err => {

          this.backend.getCategories_BE().subscribe({

            next: x => {
              //console.log(`Categories: ${JSON.stringify(x)}`);

              if (x != null) {
                //console.log(x);
                this.status.updateCategoriesAPI(x);
                this.backend.updateCategoriesFallback(x).subscribe();

              } else {
                console.log("ERROR! Categories couldn't be retrieved");
              }

            },

            error: err => {

              this.backend.getCategories_IT().subscribe({

                next: x => {
                  //console.log(`Categories: ${JSON.stringify(x)}`);

                  if (x != null) {
                    //console.log(x);
                    this.status.updateCategoriesAPI(x);
                    this.backend.updateCategoriesFallback(x).subscribe();

                  } else {
                    console.log("ERROR! Categories couldn't be retrieved");
                  }

                },

                error: err => {

                  this.backend.getCategoriesFallback().subscribe({
                    next: x => {

                      if (x.data != null) {
                        let body = x.data;
                        this.status.updateCategoriesAPI(body);
                      }
                      this.timeout.set(true);

                      console.log(err.message + " while requesting categories API");

                    },
                    error: err => err
                  });

                }

              });

            }

          });

        }

      });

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

  refreshContent() {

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

  recoverPackage(index: number) {

    const currPackage = this.deletedPackages()[index];

    this.backend.recoverDeletedPackage(currPackage).subscribe(x => {
      //console.log(`Recover Package: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! The package couldn't be recovered.");
          //console.log(x);
          break;

        default:
          //console.log(x); // Success
          this.openSnackbar(x.message);
          this.refreshContent();
          break;
      }

    });

  }

  deletePackageForever(package_id: number, tracking_number: string) {
    const dialogRef = this.dialog.open(ConfirmationDialog);

    dialogRef.afterClosed().subscribe(dialogResult => {

      if (dialogResult == true) {

        this.backend.deleteDeletedPackage(package_id, tracking_number).subscribe(x => {
          //console.log(`Delete Package: ${JSON.stringify(x)}`);

          switch (x.status) {
            case 1:
              console.log("ERROR! The package couldn't be deleted.");
              //console.log(x);
              break;

            default:
              //console.log(x); // Success
              this.openSnackbar(x.message);
              this.refreshContent();
              break;
          }

        });
      }

    });

  }

}