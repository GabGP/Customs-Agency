import { Component, computed, inject, signal } from '@angular/core';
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
import { Router } from '@angular/router';
import { LocalService } from '../../services/local';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-taxes',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDialogModule,
    MatCardModule,
    MatProgressSpinnerModule],
  templateUrl: './taxes.html',
  styleUrl: './taxes.scss'
})
export class TaxesComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private local = inject(LocalService);

  // SIGNAl
  states = computed(() => this.status.status().states);
  adminView = computed(() => this.status.status().adminView);
  categoriesAPI = computed(() => this.status.status().categoriesAPI);

  timeout = signal(false);
  isLoading = signal(true);
  sender = signal("");

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  // Table Attributes
  displayedColumns = ['id', 'name', 'tax'];


  ngOnInit(): void {

    this.status.clearCategoriesAPI();

    this.isLoading = signal(true);

    this.backend.getCategories_FR().subscribe({

      next: x => {
        //console.log(`Categories: ${JSON.stringify(x)}`);

        if (x != null) {
          //console.log(x);
          this.sender.set("France");
          this.isLoading.set(false);
          this.status.updateCategoriesAPI(x);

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
              this.sender.set("Belgium");
              this.isLoading.set(false);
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
                  this.sender.set("Italy");
                  this.isLoading.set(false);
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

                this.sender.set("Fallback Data");
                this.isLoading.set(false);
                this.status.updateCategoriesAPI(body);
                console.log(err.message + " while requesting categories API");
              }

            });

          }

        });

      }

    });

  }

  refreshTable() {

    this.status.clearCategoriesAPI();

    this.isLoading = signal(true);

    this.backend.getCategories_FR().subscribe({

      next: x => {
        //console.log(`Categories: ${JSON.stringify(x)}`);

        if (x != null) {
          //console.log(x);
          this.sender.set("France");
          this.isLoading.set(false);
          this.status.updateCategoriesAPI(x);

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
              this.sender.set("Belgium");
              this.isLoading.set(false);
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
                  this.sender.set("Italy");
                  this.isLoading.set(false);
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
                    "Nombre": "Maquinariay Equipo Industrial", "Impuesto": "0.10"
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

                this.sender.set("Fallback Data");
                this.isLoading.set(false);
                this.status.updateCategoriesAPI(body);
                console.log(err.message + " while requesting categories API");
              }

            });

          }

        });

      }

    });

  }

}