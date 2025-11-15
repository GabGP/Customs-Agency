import { ChangeDetectorRef, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LocalService } from '../../../services/local';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { DatePipe } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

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
    MatProgressBarModule,
    MatDialogModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './package-view.html',
  styleUrl: './package-view.scss'
})
export class PackageViewComponent {
  private router = inject(Router);
  private currRoute = inject(ActivatedRoute);
  private backend = inject(BackendService);
  private status = inject(StateService);
  private snackbar = inject(MatSnackBar);
  private local = inject(LocalService);
  private dialog = inject(MatDialog);

  dialogData = { title: '', message: '', function: 0 };

  // SIGNAl
  countries = computed(() => this.status.status().countries);
  currService = computed(() => this.status.status().currService);
  currPackages = computed(() => this.status.status().currPackages);
  adminView = computed(() => this.status.status().adminView);

  transportAPI = computed(() => this.status.status().transportAPI);
  categoriesAPI = computed(() => this.status.status().categoriesAPI);

  timeout = signal(false);
  isCategoriesLoading = signal(true);

  // Edit Mode

  editMode = false;

  changeEditState() {
    this.editMode = !this.editMode;
    this.ngOnInit();
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  openSnackbar(message: string) {
    this.snackbar.open(message, 'OK');
  }

  ngOnInit(): void {

    this.isCategoriesLoading = signal(true);

    this.currRoute.queryParams.subscribe(params => {
      this.currTrackingNumber = params['tn'];
    });

    this.status.clearCountriesTable();
    this.status.clearCurrServiceTable();
    this.status.clearCurrPackagesTable();
    this.status.clearCategoriesAPI();
    this.status.clearTransportAPI();
    this.clearThesePackages();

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

    if (this.adminView()) {

      this.backend.getPackagesFromServiceAdmin(this.currTrackingNumber).subscribe(x => {
        //console.log(`Package from Service: ${JSON.stringify(x)}`);

        switch (x.status) {
          case 1:
            console.log("ERROR! Packages couldn't be retrieved");
            //console.log(x);
            break;

          case 2:
            //console.log(x); // No packages
            break;

          default:
            //console.log(x); // Success

            if (x.data != null) {
              this.documentID = x.data[0].documento_id;

              var newService = {
                blanding: x.data[0].blanding,
                document_id: x.data[0].documento_id,
                transport: x.data[0].transporte,
                service_type: x.data[0].exp_imp,
                country_origin: x.data[0].pais_origen,
                country_name_origin: x.data[0].nombre_pais_origen,
                country_iso_code_origin: x.data[0].codigo_iso_origen,
                country_destination: x.data[0].pais_destino,
                country_name_destination: x.data[0].nombre_pais_destino,
                country_iso_code_destination: x.data[0].codigo_iso_destino,
                status_id: x.data[0].status_id,
                status: x.data[0].status
              };

              this.service_type = x.data[0].exp_imp;
              this.country_origin = x.data[0].pais_origen;
              this.country_destination = x.data[0].pais_destino;

              this.status.updateCurrServiceTable(newService);

              x.data.forEach(currPackage => {
                var newPackage = {
                  "paquete_id": currPackage.paquete_id,
                  "tracking_number": currPackage.tracking_number,
                  "descripcion": currPackage.descripcion,
                  "categoria": currPackage.categoria,
                  "unidades": currPackage.unidades,
                  "peso_kg": currPackage.peso_kg,
                  "volumen_m3": currPackage.volumen_m3,
                  "precio_cont_usd": currPackage.precio_cont_usd
                };

                this.packages.push(newPackage);
              });

              this.status.updateCurrPackagesTable(this.packages);
              //console.log(this.currPackages())

              if (this.currService().status_id > 1) {

                this.backend.getDUCAFromService(this.currTrackingNumber).subscribe(x => {

                  switch (x.status) {
                    case 1:
                      console.log("ERROR! DUCA ID couldn't be retrieved");
                      //console.log(x);
                      break;

                    case 2:
                      //console.log(x); // No DUCA
                      break;

                    default:
                      //console.log(x); // Success

                      if (x.data != null) {
                        this.duca_id.set(x.data[0].duca_id);

                        if (this.currService().status_id == 2) {

                          const COUNTRY = (this.service_type == 0) ? this.country_origin : this.country_destination;

                          this.backend.consultDUCA(this.duca_id(), COUNTRY).subscribe(x => {
                            //console.log(`DUCA: ${JSON.stringify(x)}`);

                            if (x.Saldo != undefined) {
                              this.toPay.set(x.Saldo);

                            }

                          });

                        }
                      }
                      break;
                  }

                });

              }

            }
            break;
        }

      });

    } else {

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

              this.backend.getPackagesFromService(this.currTrackingNumber, this.documentID).subscribe(x => {
                //console.log(`Package from Service: ${JSON.stringify(x)}`);

                switch (x.status) {
                  case 1:
                    console.log("ERROR! Packages couldn't be retrieved");
                    //console.log(x);
                    break;

                  case 2:
                    //console.log(x); // No packages
                    break;

                  default:
                    //console.log(x); // Success

                    if (x.data != null) {
                      this.documentID = x.data[0].documento_id;

                      var newService = {
                        blanding: x.data[0].blanding,
                        document_id: x.data[0].documento_id,
                        transport: x.data[0].transporte,
                        service_type: x.data[0].exp_imp,
                        country_origin: x.data[0].pais_origen,
                        country_name_origin: x.data[0].nombre_pais_origen,
                        country_iso_code_origin: x.data[0].codigo_iso_origen,
                        country_destination: x.data[0].pais_destino,
                        country_name_destination: x.data[0].nombre_pais_destino,
                        country_iso_code_destination: x.data[0].codigo_iso_destino,
                        status_id: x.data[0].status_id,
                        status: x.data[0].status
                      };

                      this.country_origin = x.data[0].pais_origen;
                      this.country_destination = x.data[0].pais_destino;

                      this.status.updateCurrServiceTable(newService);

                      x.data.forEach(currPackage => {
                        var newPackage = {
                          "paquete_id": currPackage.paquete_id,
                          "tracking_number": currPackage.tracking_number,
                          "descripcion": currPackage.descripcion,
                          "categoria": currPackage.categoria,
                          "unidades": currPackage.unidades,
                          "peso_kg": currPackage.peso_kg,
                          "volumen_m3": currPackage.volumen_m3,
                          "precio_cont_usd": currPackage.precio_cont_usd
                        };

                        this.packages.push(newPackage);
                      });

                      this.status.updateCurrPackagesTable(this.packages);

                      if (this.currService().status_id > 1) {

                        this.backend.getDUCAFromService(this.currTrackingNumber).subscribe(x => {

                          switch (x.status) {
                            case 1:
                              console.log("ERROR! DUCA ID couldn't be retrieved");
                              //console.log(x);
                              break;

                            case 2:
                              //console.log(x); // No DUCA
                              break;

                            default:
                              //console.log(x); // Success

                              if (x.data != null) {
                                this.duca_id.set(x.data[0].duca_id);

                                if (this.currService().status_id == 2) {
                                  const COUNTRY = (this.service_type == 0) ? this.country_origin : this.country_destination;

                                  this.backend.consultDUCA(this.duca_id(), COUNTRY).subscribe(x => {
                                    //console.log(`DUCA: ${JSON.stringify(x)}`);

                                    if (x.Saldo != undefined) {
                                      this.toPay.set(x.Saldo);

                                    }

                                  });

                                }
                              }
                              break;
                          }

                        });

                      }

                    }
                    break;
                }

              });

            }
        }
      });

    }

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
          this.status.updateCategoriesAPI(x);
          this.isCategoriesLoading.set(false);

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
              this.isCategoriesLoading.set(false);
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
                  this.isCategoriesLoading.set(false);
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
                this.isCategoriesLoading.set(false);
                console.log(err.message + " while requesting categories API");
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

  // Packages

  packages: any[] = [];
  deletedPackages: any[] = [];
  comment: string = "";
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

  getsRemoved: boolean = false;

  confirmRemoval() {
    this.getsRemoved = true;
  }

  removeThisPackage(packageNumber: number, packageID: number, template: any) {

    if (packageID != undefined) {

      this.dialogData.title = 'Remove Package';
      this.dialogData.message = 'Are you sure you want to make this change?';
      this.dialog.open(template).afterClosed().subscribe(x => {

        if (this.getsRemoved) {

          var deletedPackage = { "paquete_id": packageID, "tracking_number": this.currTrackingNumber, "comentario": this.comment }
          this.deletedPackages.push(deletedPackage);

          var deleteCount = 1;
          this.packages.splice(packageNumber, deleteCount);

          this.cdRef.detectChanges();
        }

        this.getsRemoved = false;
        this.comment = "";

      });

    } else {

      var deleteCount = 1;
      this.packages.splice(packageNumber, deleteCount);

    }

  }

  constructor(private cdRef: ChangeDetectorRef) { }

  clearThesePackages() {
    this.packages = [];
    this.deletedPackages = [];
    this.comment = "";
  }

  // Submit Registration

  currTrackingNumber: string = "";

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

    if (this.packages.length != 0) {

      this.packages.forEach(currPackage => {
        if ((currPackage.descripcion == "") || (currPackage.categoria <= 0) || (currPackage.unidades <= 0) || (currPackage.peso_kg <= 0) || (currPackage.volumen_m3 <= 0) || (currPackage.precio_cont_usd <= 0)) {
          result = false;
        }
      });

    } else {
      result = false;
    }

    return result;
  }

  // Update Registration

  updateRegistration() {

    if (this.checkIfNotEmpty()) {

      this.backend.updateServicePackages(this.packages, this.deletedPackages).subscribe(x => {

        this.openSnackbar(x.message);

        if (x.status == 0) {
          this.editMode = false;
          this.ngOnInit();

        }

      });

    } else {

      this.openSnackbar("ERROR! Check your input. One or more fields are either empty or contain default values.");

    }

  }

  // Submit Packages for Verification - Simulation

  submitPackagesForVerification() {

    this.backend.updateServiceStatus(0, this.currTrackingNumber).subscribe(x => {
      //console.log(`PackagesToService: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          this.openSnackbar("ERROR! Status change not possible.");
          break;

        case 2:
          this.openSnackbar("Status change failed!"); // Status change failed
          break;

        default:
          // Success!

          this.ngOnInit();
          break;
      }

    });

  }

  // Request Updates and Verification - Simulation

  requestUpdatesAndVerification() {

    this.backend.updateServiceStatus(1, this.currTrackingNumber).subscribe(x => {
      //console.log(`PackagesToService: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          this.openSnackbar("ERROR! Status change not possible.");
          break;

        case 2:
          this.openSnackbar("Status change failed!"); // Status change failed
          break;

        default:
          // Success!

          this.ngOnInit();
          break;
      }

    });

  }

  // Approve Registration

  duca_id = signal(0);

  approveRegistration() {
    const CUSTOMS_ID = "522165433216";
    const COUNTRY_ISSUED = "FR";
    const COUNTRY = (this.service_type == 0) ? this.country_origin : this.country_destination;
    var currDateTime = new Date();
    const DATE_ISSUED = new DatePipe("en-US").transform(currDateTime, 'yMMdd');

    var message = {
      "Encabezado": {
        "idAgenteAduanero": CUSTOMS_ID,
        "Blanding": this.currService().blanding,
        "PaisEmision": COUNTRY_ISSUED,
        "fecha_emision": DATE_ISSUED,
        "Aduana_Origen": this.currService().country_name_origin,
        "Aduana_Destino": this.currService().country_name_destination,
        "DUI": this.documentID,
        "ModoTransporte": this.currService().transport,
        "PaisProcedencia": this.currService().country_iso_code_origin,
        "PaisDestino": this.currService().country_iso_code_destination
      },
      "Detalle": new Array<{}>
    }

    this.currPackages().forEach(currPackage => {
      var currContent = {
        "DescripcionMercancia": currPackage.descripcion,
        "CategoriaMercancia": currPackage.categoria,
        "Unidades": currPackage.unidades,
        "PesoKG": currPackage.peso_kg,
        "ValorMercancia": currPackage.precio_cont_usd,
        "Volumen": currPackage.volumen_m3
      }

      message.Detalle.push(currContent);
    });

    // console.log(message);

    this.backend.submitDUCA(message, COUNTRY).subscribe({
      next: x => {
        //console.log(`PackagesToService: ${JSON.stringify(x)}`);

        if (x.ID != undefined) {
          this.openSnackbar("Submission successful!"); // Success!

          this.duca_id.set(x.ID);

          this.backend.updateServiceDUCA(this.duca_id(), this.currTrackingNumber).subscribe(x => {

            if (x.status != 0) {
              this.openSnackbar("ERROR! DUCA ID couldn't be stored.");
            } else {
              // Success! Change status to DUCA submitted

              this.backend.updateServiceStatus(2, this.currTrackingNumber).subscribe(x => {
                //console.log(`PackagesToService: ${JSON.stringify(x)}`);

                switch (x.status) {
                  case 1:
                    this.openSnackbar("ERROR! Status change not possible.");
                    break;

                  case 2:
                    this.openSnackbar("Status change failed!"); // Status change failed
                    break;

                  default:
                    // Success!

                    this.ngOnInit();
                    break;
                }

              });

            }

          });

        } else {
          this.openSnackbar(x);
        }

      },
      error: err => this.openSnackbar(err)
      
    });

  }

  // Send Payment Confirmation - Simulation

  receiptNumber: number = 0;
  amount: number = 0;
  toPay = signal(-1);

  sendPaymentConfirmation() {

    const COUNTRY = (this.service_type == 0) ? this.country_origin : this.country_destination;

    if (this.toPay() >= 0) {

      if (this.amount > 0) {

        this.backend.payDUCA(this.duca_id(), this.amount, this.receiptNumber, COUNTRY).subscribe({
          next: x => {

            this.openSnackbar(x.mensaje);

            if (x.codigo == 0) {

              this.backend.consultDUCA(this.duca_id(), COUNTRY).subscribe({
                next: x => {
                  //console.log(`DUCA: ${JSON.stringify(x)}`);

                  if (x.Saldo != undefined) {
                    this.toPay.set(x.Saldo);

                    if (this.toPay() <= 0) {

                      this.backend.updateServiceStatus(3, this.currTrackingNumber).subscribe({
                        next: x => {
                          //console.log(`Service: ${JSON.stringify(x)}`);

                          switch (x.status) {
                            case 1:
                              this.openSnackbar("ERROR! Status change not possible.");
                              break;

                            case 2:
                              this.openSnackbar("Status change failed!"); // Status change failed
                              break;

                            default:
                              // Success!

                              this.ngOnInit();
                              break;
                          }

                        },
                        error: err => this.openSnackbar(err)

                      });

                    }
                  }

                },
                error: err => this.openSnackbar(err)

              });
            }

          },
          error: err => this.openSnackbar(err)

        });

      } else {

        this.openSnackbar("The amount cannot be less or equal to 0.");
      }

    } else {

      this.openSnackbar("The amount to be paid has not been retrieved correctly. Please try again later.")
    }

  }

  completeTheProcess() {

    this.backend.updateServiceStatus(3, this.currTrackingNumber).subscribe(x => {
      //console.log(`Service: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          this.openSnackbar("ERROR! Status change not possible.");
          break;

        case 2:
          this.openSnackbar("Status change failed!"); // Status change failed
          break;

        default:
          // Success!

          this.ngOnInit();
          break;
      }

    });

  }




  getEstimatedTotal() {
    var result = 0;

    this.currPackages().forEach(currPackage => {

      this.categoriesAPI().forEach(currCategory => {

        if (currPackage.categoria == currCategory.idCategoria) {

          result = result + currPackage.precio_cont_usd * currCategory.Impuesto;

        }

      });
    });

    return result.toFixed(2);
  }

}