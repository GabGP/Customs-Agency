import { Component, computed, inject } from '@angular/core';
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

  ngOnInit(): void {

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

    this.backend.getTransports().subscribe(x => {
      //console.log(`Transports: ${JSON.stringify(x)}`);

      if (x != null) {
        //console.log(x);
        this.status.updateTransportAPI(x);

      } else {
        console.log("ERROR! Mode of transport couldn't be retrieved");
      }

    });

    this.backend.getCategories().subscribe(x => {
      //console.log(`Categories: ${JSON.stringify(x)}`);

      if (x != null) {
        //console.log(x);
        this.status.updateCategoriesAPI(x);

      } else {
        console.log("ERROR! Categories couldn't be retrieved");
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
      description: "",
      category: 0,
      units: 0,
      weight: 0,
      volume: 0,
      price: 0
    }

    this.packages.push(newPackage);
  }

  removeThisPackage(packageNumber: number) {
    var deleteCount = 1;
    this.packages.splice(packageNumber, deleteCount);
  }

  // Submit Registration

  storedPackages: any[] = [];
  currTrackingNumber: string = "";

  documentID = 0;
  transport: number = 0;
  service_type: number = 1; // Default: Import 
  country_origin: string = "";
  country_destination: string = "";

  clearRegistration() {
    this.storedPackages = [{}];
    this.currTrackingNumber = "";
  }

  clearCountries() {
    this.country_origin = "";
    this.country_destination = "";
  }

  checkIfNotEmpty() {
    var result = true;

    if ((this.transport != 0) && (this.country_origin != "") && (this.country_origin != "")) {

      if (this.packages.length != 0) {

        this.packages.forEach(currPackage => {
          if ((currPackage.description == "") || (currPackage.category == 0) || (currPackage.units <= 0) || (currPackage.weight <= 0) || (currPackage.volume <= 0) || (currPackage.price <= 0)) {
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
    var status_id = -1; // Registration Received

    if (this.checkIfNotEmpty()) {

      this.clearRegistration();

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

            this.packages.forEach(currPackage => {

              this.backend.addPackage(
                this.getUserID(),
                currPackage.description,
                currPackage.units,
                currPackage.weight,
                currPackage.volume,
                currPackage.price,
                currPackage.category

              ).subscribe(x => {
                //console.log(`Package: ${JSON.stringify(x)}`);

                switch (x.status) {
                  case 1:
                    this.openSnackbar("ERROR! Package storage failed.");
                    break;

                  case 2:
                    this.openSnackbar(x.message); // Package storage failed
                    break;

                  default:
                    this.openSnackbar(x.message); // Success!

                    var newPackage = {
                      package_id: x.data,
                      description: currPackage.description,
                      category: currPackage.category,
                      units: currPackage.units,
                      weight: currPackage.weight,
                      volume: currPackage.volume,
                      price: currPackage.price
                    };

                    this.storedPackages.push(newPackage);

                    if (this.storedPackages.length != 0) {

                      this.currTrackingNumber = this.generateRandomString(16);
                      console.log(this.currTrackingNumber);

                      // Export
                      if (this.service_type == 0) {

                        switch (this.country_origin) {
                          case 'Francia':

                            break;

                          case 'Belgica':

                            break;

                          case 'David':

                            break;

                        }

                        // Import
                      } else if (this.service_type == 1) {

                        switch (this.country_destination) {
                          case 'Francia':

                            break;

                          case 'Belgica':

                            break;

                          case 'David':

                            break;

                        }

                      }

                      // This is a placeholder until we define who works with who.
                      this.backend.addService(
                        this.currTrackingNumber,
                        this.documentID,
                        this.transport,
                        this.country_origin,
                        this.country_destination,
                        this.service_type,
                        status_id

                      ).subscribe(x => {
                        console.log(`Registration: ${JSON.stringify(x)}`);

                        switch (x.status) {
                          case 1:
                            this.openSnackbar("ERROR!");
                            break;

                          case 2:
                            this.openSnackbar(x.message); // Service entry failed
                            break;

                          default:
                            this.addPackagesToService();
                            break;
                        }

                      });

                    } else {

                      this.openSnackbar("ERROR! There are no packages to store.");

                    }

                    break;
                }

              });

            });

            break;
        }

      });

    } else {

      this.openSnackbar("ERROR! Check your input. One or more fields are either empty or contain default values.");

    }

  }

  addPackagesToService() {

    if (this.storedPackages.length != 0) {

      this.storedPackages.forEach(currPackage => {

        if (currPackage != null) {

          this.backend.addPackageToService(
            this.currTrackingNumber,
            currPackage.package_id

          ).subscribe(x => {
            //console.log(`PackagesToService: ${JSON.stringify(x)}`);

            switch (x.status) {
              case 1:
                this.openSnackbar("ERROR!");
                break;

              case 2:
                this.openSnackbar(x.message); // Service entry failed
                break;

              default:
                this.openSnackbar("Registration successful!"); // Success!
                this.goTo('services');
                break;
            }

          });

        }

      });

    } else {

      this.openSnackbar("ERROR!");

    }

  }

  getEstimatedTotal() {
    var result = 0;

    this.packages.forEach(currPackage => {
      this.categoriesAPI().forEach(currCategory => {

        if (currPackage.category == currCategory.idCategoria) {

          result = result + currPackage.price * currCategory.Impuesto;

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

}