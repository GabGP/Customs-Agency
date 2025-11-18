import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LocalService } from '../../../services/local';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion'
import Randomstring from 'randomstring';
import { MatTooltip } from "@angular/material/tooltip";

@Component({
  selector: 'app-package-registration',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,
    MatOptionModule,
    MatSelectModule,
    MatCardModule,
    MatExpansionModule,
    MatTooltip
  ],
  templateUrl: './package-registration.html',
  styleUrl: './package-registration.scss'
})
export class PackageRegistrationComponent {
  private router = inject(Router);
  private backend = inject(BackendService);
  private status = inject(StateService);
  private snackbar = inject(MatSnackBar);
  private local = inject(LocalService);

  // SIGNAl
  countries = computed(() => this.status.status().countries);
  transportAPI = computed(() => this.status.status().transportAPI);
  categoriesAPI = computed(() => this.status.status().categoriesAPI);
  localMode = signal(false);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  openSnackbar(message: string) {
    this.snackbar.open(message, 'OK');
  }

  timeout = signal(false);

  ngOnInit(): void {

    this.currTrackingNumber = this.generateRandomString(16);
    this.blanding = this.generateRandomNumber(7);

    this.status.clearCategoriesAPI();
    this.status.clearTransportAPI();

    this.backend.getCountriesOrderedByName().subscribe(x => {
      //console.log(`Countries: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! Countries couldn't be retrieved");
          //console.log(x);
          break;

        case 2:
          //console.log(x); // No countries
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateCountriesTable(x.data);
          }
          break;
      }

    });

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

            this.backend.getTransportsFallback().subscribe({
              next: x => {

                if (x.data != null) {
                  let body = x.data;
                  this.status.updateTransportAPI(body);
                  this.timeout.set(true);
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

  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  // Change Local Mode

  changeLocalMode() {
    this.localMode.set(!this.localMode());
  }

  // Packages

  packages: any[] = [];
  packageCounter: number = 1;

  addPackage() {
    var newPackage = {
      "tracking_number": this.currTrackingNumber,
      "descripcion": "",
      "categoria": 0,
      "unidades": 0,
      "peso_kg": 0,
      "volumen_m3": 0,
      "precio_cont_usd": 0
    }

    this.packages.push(newPackage);
  }

  removeThisPackage(packageNumber: number) {
    var deleteCount = 1;
    this.packages.splice(packageNumber, deleteCount);
  }

  // Submit Registration

  currTrackingNumber: string = "";
  blanding: number = 0;
  documentID = 0;
  transport: number = 0;
  service_type: number = 1; // Default: Import 
  country_origin: string = "";
  country_destination: string = "";

  clearRegistration() {
    this.packages = [];
    this.currTrackingNumber = "";
  }

  clearCountries() {
    this.country_origin = "";
    this.country_destination = "";
  }

  checkIfNotEmpty() {
    var result = true;

    if ((this.transport != 0) && (this.country_origin != "") && (this.country_destination != "")) {

      if (this.packages.length != 0) {

        this.packages.forEach(currPackage => {
          if ((currPackage.descripcion == "") || (currPackage.categoria <= 0) || (currPackage.unidades <= 0) || (currPackage.peso_kg <= 0) || (currPackage.volumen_m3 <= 0) || (currPackage.precio_cont_usd <= 0)) {
            result = false;
          }
        });

      } else {
        result = false;
      }

    } else {
      result = false;
    }

    return result;
  }

  submitRegistration() {

    if (this.checkIfNotEmpty()) {

      //this.clearRegistration();

      this.backend.getUserInformation(this.getUserID()).subscribe(x => {

        switch (x.status) {
          case 1:
            this.openSnackbar("ERROR! Document ID retrieval failed.");
            break;

          case 2:
            this.openSnackbar(x.message); // User 
            break;

          default:

            if (x.data != null) {

              this.documentID = x.data[0].documento_id;

              var status_id = -1; // Registration Received

              var service =
              {
                "tracking_number": this.currTrackingNumber,
                "blanding": this.blanding,
                "documento_id": this.documentID,
                "exp_imp": this.service_type,
                "transporte": this.transport,
                "pais_origen": this.country_origin,
                "pais_destino": this.country_destination,
                "status_id": status_id
              }

              let body = {
                "servicio": service,
                "paquetes": this.packages
              };

              if (this.localMode() == false) {

                const COUNTRY_PROCESSING = (this.service_type == 0) ? this.country_origin : this.country_destination;

                this.backend.addService(service, this.packages, COUNTRY_PROCESSING).subscribe({
                  next: x => {
                    if (COUNTRY_PROCESSING != "FR") {
                      this.backend.logRegistration("Registration", "Request", JSON.stringify(body), COUNTRY_PROCESSING).subscribe();
                      this.backend.logRegistration("Registration", "Response", x, COUNTRY_PROCESSING).subscribe();
                    }

                    if (x.message != undefined) {
                      this.openSnackbar(x.message);
                    } else if (x.mensaje != undefined) {
                      this.openSnackbar(x.mensaje);
                    } else {
                      this.openSnackbar(JSON.stringify(x))
                    }

                    if ((x.status == 0) || (x.status == 200)) {
                      this.goTo("services");
                    }

                  },
                  error: err => { 
                    this.openSnackbar(err)
                    this.backend.logRegistration("Registration", "Request", JSON.stringify(body), COUNTRY_PROCESSING).subscribe();
                    this.backend.logRegistration("Registration", "Response", err, COUNTRY_PROCESSING).subscribe();
                  }
                });

              } else {
                const COUNTRY_PROCESSING = 'FR'

                this.backend.addService(service, this.packages, COUNTRY_PROCESSING).subscribe({
                  next: x => {
                    if (x.message != undefined) {
                      this.openSnackbar(x.message);
                    } else if (x.mensaje != undefined) {
                      this.openSnackbar(x.mensaje);
                    } else {
                      this.openSnackbar(JSON.stringify(x))
                    }

                    if ((x.status == 0) || (x.status == 200)) {
                      this.goTo("services");
                    }

                  },
                  error: err => this.openSnackbar(err)
                });

              }

            }

        }

      });

    } else {

      this.openSnackbar("ERROR! Check your input. One or more fields are either empty or contain default values.");

    }

  }

  getEstimatedTotal() {
    var result = 0;

    this.packages.forEach(currPackage => {

      this.categoriesAPI().forEach(currCategory => {

        if (currPackage.categoria == currCategory.idCategoria) {

          result = result + currPackage.precio_cont_usd * currCategory.Impuesto;

        }

      });
    });

    return result.toFixed(2);
  }

  generateRandomString(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const array = new Uint8Array(length);
    window.crypto.getRandomValues(array);
    return Array.from(array, byte => chars[byte % chars.length]).join('');
  }

  generateRandomNumber(length: number): number {
    const chars = '0123456789';
    const array = new Uint8Array(length);
    window.crypto.getRandomValues(array);
    return Number(Array.from(array, byte => chars[byte % chars.length]).join(''));
  }

}