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
              this.sender.set("Belgium");
              this.isLoading.set(false);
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
                  this.sender.set("Italy");
                  this.isLoading.set(false);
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
                    this.sender.set("Fallback Data");
                    this.isLoading.set(false);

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
              this.sender.set("Belgium");
              this.isLoading.set(false);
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
                  this.sender.set("Italy");
                  this.isLoading.set(false);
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
                    this.sender.set("Fallback Data");
                    this.isLoading.set(false);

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

  }

}