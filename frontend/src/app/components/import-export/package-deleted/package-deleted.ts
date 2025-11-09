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

      this.backend.getTransports().subscribe({

        next: x => {
          //console.log(`Transports: ${JSON.stringify(x)}`);

          if (x != null) {
            //console.log(x);
            this.status.updateTransportAPI(x);

          } else {
            console.log("ERROR! Mode of transport couldn't be retrieved");
          }

        },

        error: err => {
          this.timeout.set(true);

          let body = [
            {
              idTransporte: "1",
              Nombre: "Aereo"
            },
            {
              idTransporte: "2",
              Nombre: "Terrestre"
            },
            {
              idTransporte: "3",
              Nombre: "Maritimo"
            }
          ];

          this.status.updateTransportAPI(body);
          console.log(err.message + " while requesting transport API");
        }

      });

      this.backend.getCategories_FR().subscribe({

        next: x => {
          //console.log(`Categories: ${JSON.stringify(x)}`);

          if (x != null) {
            //console.log(x);
            this.status.updateCategoriesAPI(x)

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

                  } else {
                    console.log("ERROR! Categories couldn't be retrieved");
                  }

                },

                error: err => {
                  this.timeout.set(true);

                  let body = [
                    {
                      "idCategoria": 1,
                      "Nombre": "Electrónicos",
                      "Impuesto": "0.15"
                    },
                    {
                      "idCategoria": 2,
                      "Nombre": "Veh\u00edculos",
                      "Impuesto": "0.25"
                    },
                    {
                      "idCategoria": 3,
                      "Nombre": "Maquinaria y Equipo Industrial", "Impuesto": "0.10"
                    },
                    {
                      "idCategoria": 4,
                      "Nombre": "Ropa y Textiles",
                      "Impuesto": "0.08"
                    },
                    {
                      "idCategoria": 5,
                      "Nombre": "Calzado",
                      "Impuesto": "0.08"
                    },
                    {
                      "idCategoria": 6,
                      "Nombre": "Muebles",
                      "Impuesto": "0.12"
                    },
                    {
                      "idCategoria": 7,
                      "Nombre": "Juguetes",
                      "Impuesto": "0.10"
                    },
                    {
                      "idCategoria": 8,
                      "Nombre": "Medicamentos y Productos Farmac\u00e9uticos",
                      "Impuesto": "0.00"
                    },
                    {
                      "idCategoria": 9,
                      "Nombre": "Productos Qu\u00edmicos",
                      "Impuesto": "0.18"
                    },
                    {
                      "idCategoria": 10,
                      "Nombre": "Alimentos Procesados",
                      "Impuesto": "0.05"
                    },
                    {
                      "idCategoria": 11,
                      "Nombre": "Bebidas",
                      "Impuesto": "0.12"
                    },
                    {
                      "idCategoria": 12,
                      "Nombre": "Tabaco",
                      "Impuesto": "0.40"
                    },
                    {
                      "idCategoria": 13,
                      "Nombre": "Metales y Minerales",
                      "Impuesto": "0.10"
                    },
                    {
                      "idCategoria": 14,
                      "Nombre": "Productos Agr\u00edcolas",
                      "Impuesto": "0.04"
                    },
                    {
                      "idCategoria": 15,
                      "Nombre": "Productos Pesqueros",
                      "Impuesto": "0.04"
                    },
                    {
                      "idCategoria": 16,
                      "Nombre": "Combustibles y Energ\u00eda",
                      "Impuesto": "0.20"
                    },
                    {
                      "idCategoria": 17,
                      "Nombre": "Papel y Productos de Papel",
                      "Impuesto": "0.08"
                    },
                    {
                      "idCategoria": 18, "Nombre": "Productos de Pl\u00e1stico",
                      "Impuesto": "0.12"
                    },
                    {
                      "idCategoria": 19, "Nombre": "Caucho y Derivados",
                      "Impuesto": "0.12"
                    },
                    {
                      "idCategoria": 20,
                      "Nombre": "Artesan\u00edas y Productos Culturales",
                      "Impuesto": "0.05"
                    }
                  ];

                  this.status.updateCategoriesAPI(body);
                  console.log(err.message + " while requesting categories API");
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