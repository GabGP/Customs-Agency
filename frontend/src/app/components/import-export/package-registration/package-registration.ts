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
    MatExpansionModule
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

    this.backend.getCategories().subscribe({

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

        this.status.updateCategoriesAPI(body);
        console.log(err.message + " while requesting categories API");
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
      "precio_cont_$": 0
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
          if ((currPackage.descripcion == "") || (currPackage.categoria <= 0) || (currPackage.unidades <= 0) || (currPackage.peso_kg <= 0) || (currPackage.volumen_m3 <= 0) || (currPackage.precio_cont_$ <= 0)) {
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
            }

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

            // Export
            if (this.service_type == 0) {

              switch (this.country_origin) {
                case "BE": // Belgium

                  this.backend.addServiceBE(service, this.packages).subscribe(x => {

                    this.openSnackbar(x.message);

                    if (x.status == 0) {
                      this.goTo("services");
                    }

                  });

                  break;

                case "FR": // France

                  this.backend.addService(service, this.packages).subscribe(x => {

                    this.openSnackbar(x.message);

                    if (x.status == 0) {
                      this.goTo("services");
                    }

                  });

                  break;

                case "IT": // Italy

                  this.backend.addServiceIT(service, this.packages).subscribe(x => {

                    this.openSnackbar(x.message);

                    if (x.status == 0) {
                      this.goTo("services");
                    }

                  });

                  break;

              }

              // Import
            } else if (this.service_type == 1) {

              switch (this.country_destination) {
                case "BE": // Belgium

                  this.backend.addServiceBE(service, this.packages).subscribe(x => {

                    this.openSnackbar(x.message);

                    if (x.status == 0) {
                      this.goTo("services");
                    }

                  });

                  break;

                case "FR": // France

                  this.backend.addService(service, this.packages).subscribe(x => {

                    this.openSnackbar(x.message);

                    if (x.status == 0) {
                      this.goTo("services");
                    }

                  });

                  break;

                case "IT": // Italy

                  this.backend.addServiceIT(service, this.packages).subscribe(x => {

                    this.openSnackbar(x.message);

                    if (x.status == 0) {
                      this.goTo("services");
                    }

                  });

                  break;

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

          result = result + currPackage.precio_cont_$ * currCategory.Impuesto;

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