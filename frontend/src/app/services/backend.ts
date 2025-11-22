import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CountriesResponse, ImportExportPackagesResponse, ImportExportResponse, ImportExportStatusResponse, PackagesResponse, UsersResponse } from '../models/response.model';
import { catchError, throwError, timeout } from 'rxjs';

const DOMAIN = "http://26.94.87.242:3333" // PC
// const DOMAIN = "http://26.65.135.152:3333" // Laptop
const C_DOMAIN = "http://26.52.44.2:3030"
const J_DOMAIN = DOMAIN

const V_DOMAIN = "http://26.219.226.168"
const E_DOMAIN = "http://26.197.237.32"
const D_DOMAIN = "http://26.219.226.168"

const EC_DOMAIN = "http://26.64.77.17:80"
const F_DOMAIN = "http://26.17.225.161"

const TIMEOUT = 1000 // ms

@Injectable({
  providedIn: 'root'
})
export class BackendService {
  private http = inject(HttpClient);

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ "Content-Type": "application/json" });
  }

  // COUNTRIES

  addCountry(country_name: string, iso_code: string) {
    let headers = this.getHeaders();

    let body = { "nombre_pais": country_name, "codigo_iso": iso_code };

    return this.http.post<CountriesResponse>(`${DOMAIN}/country-add`, body, { headers });
  }

  getCountries() {
    let headers = this.getHeaders();

    return this.http.post<CountriesResponse>(`${DOMAIN}/countries`, null, { headers });
  }

  getCountriesOrderedByName() {
    let headers = this.getHeaders();

    return this.http.post<CountriesResponse>(`${DOMAIN}/countries-by-name`, null, { headers });
  }

  updateCountry(country_id: number, country_name: string, iso_code: string) {
    let headers = this.getHeaders();

    let body = { "nombre_pais": country_name, "codigo_iso": iso_code, "id": country_id };

    return this.http.post<CountriesResponse>(`${DOMAIN}/country-update`, body, { headers });
  }

  deleteCountry(country_id: number) {
    let headers = this.getHeaders();

    let body = { "id": country_id };

    return this.http.post<CountriesResponse>(`${DOMAIN}/country-delete`, body, { headers });
  }

  // USERS

  signupUser(
    name: string,
    last_name: string,
    country_id: number,
    document_id: number,
    phone_number: number,
    email: string,
    password: string
  ) {
    let headers = this.getHeaders();

    let body = {
      "nombre": name,
      "apellido": last_name,
      "pais": country_id,
      "documento_id": document_id,
      "telefono": phone_number,
      "correo": email,
      "codigo": password
    };

    return this.http.post<UsersResponse>(`${DOMAIN}/signup`, body, { headers });
  }

  authUser(
    email: string,
    password: string
  ) {
    let headers = this.getHeaders();

    let body = {
      "correo": email,
      "codigo": password
    };

    return this.http.post<UsersResponse>(`${DOMAIN}/auth`, body, { headers });
  }

  getUserInformation(user_id: number) {
    let headers = this.getHeaders();

    let body = { "id": user_id };

    return this.http.post<UsersResponse>(`${DOMAIN}/account-information`, body, { headers });
  }

  updateUserInformation(body: any) {
    let headers = this.getHeaders();

    return this.http.post<UsersResponse>(`${DOMAIN}/account-update`, body, { headers });
  }

  updateLoginInformation(body: any) {
    let headers = this.getHeaders();

    return this.http.post<UsersResponse>(`${DOMAIN}/account-login-update`, body, { headers });
  }

  deleteAccount(body: any) {
    let headers = this.getHeaders();

    return this.http.post<UsersResponse>(`${DOMAIN}/account-delete`, body, { headers });
  }

  // STATUS

  addStatus(status_id: number, description: string) {
    let headers = this.getHeaders();

    let body = { "id": status_id, "descripcion": description };

    return this.http.post<ImportExportStatusResponse>(`${DOMAIN}/status-add`, body, { headers });
  }

  getStates() {
    let headers = this.getHeaders();

    return this.http.post<ImportExportStatusResponse>(`${DOMAIN}/status`, null, { headers });
  }

  updateStatus(status_id: number, description: string, new_status_id: number) {
    let headers = this.getHeaders();

    let body = { "id": status_id, "descripcion": description, "new_id": new_status_id };

    return this.http.post<ImportExportStatusResponse>(`${DOMAIN}/status-update`, body, { headers });
  }

  deleteStatus(status_id: number) {
    let headers = this.getHeaders();

    let body = { "id": status_id };

    return this.http.post<ImportExportStatusResponse>(`${DOMAIN}/status-delete`, body, { headers });
  }

  // SERVICE

  updateServiceDUCA(duca_id: number, tracking_number: string) {
    let headers = this.getHeaders();

    let body = {
      "duca_id": duca_id,
      "tracking_number": tracking_number
    };

    return this.http.post<ImportExportResponse>(`${DOMAIN}/service-duca-update`, body, { headers });
  }

  updateServiceSAT(sat: string, tracking_number: string) {
    let headers = this.getHeaders();

    let body = {
      "sat": sat,
      "tracking_number": tracking_number
    };

    return this.http.post<any>(`${DOMAIN}/service-sat-update`, body, { headers });
  }

  getServicesSummary(document_id: number) {
    let headers = this.getHeaders();

    let body = { "documento_id": document_id };

    return this.http.post<ImportExportPackagesResponse>(`${DOMAIN}/services-summary`, body, { headers });
  }

  getServicesSummaryAdmin() {
    let headers = this.getHeaders();

    return this.http.get<ImportExportPackagesResponse>(`${DOMAIN}/services-summary-admin`, { headers });
  }

  getServicesCount(documentID: number) {
    let headers = this.getHeaders();

    let body = {
      "documento_id": documentID
    }

    return this.http.post<any>(`${DOMAIN}/services-pending`, body, { headers });
  }

  getServicesCountAdmin() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${DOMAIN}/services-pending-admin`, { headers });
  }

  getPackagesFromService(tracking_number: string, document_id: number) {
    let headers = this.getHeaders();

    return this.http.get<ImportExportPackagesResponse>(`${DOMAIN}/package-service-get/${tracking_number}/${document_id}`, { headers });
  }

  getPackagesFromServiceAdmin(tracking_number: string) {
    let headers = this.getHeaders();

    return this.http.get<ImportExportPackagesResponse>(`${DOMAIN}/package-service-get-admin/${tracking_number}`, { headers });
  }

  getDUCAFromService(tracking_number: string) {
    let headers = this.getHeaders();

    return this.http.get<ImportExportPackagesResponse>(`${DOMAIN}/service-duca-get/${tracking_number}`, { headers });
  }

  // DELETED PACKAGES

  getDeletedPackages(document_id: number) {
    let headers = this.getHeaders();

    let body = { "documento_id": document_id }

    return this.http.post<any>(`${DOMAIN}/services-packages-deleted`, body, { headers });
  }

  getDeletedPackagesAdmin() {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/services-packages-deleted-admin`, null, { headers });
  }

  getDeletedPackagesCount(document_id: number) {
    let headers = this.getHeaders();

    let body = { "documento_id": document_id }

    return this.http.post<any>(`${DOMAIN}/services-packages-deleted-count`, body, { headers });
  }

  getDeletedPackagesCountAdmin() {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/services-packages-deleted-count-admin`, null, { headers });
  }

  recoverDeletedPackage(body: any) {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/services-package-deleted-recover`, body, { headers });
  }

  deleteDeletedPackage(package_id: number, tracking_number: string) {
    let headers = this.getHeaders();

    let body = { "paquete_id": package_id, tracking_number: tracking_number }

    return this.http.post<any>(`${DOMAIN}/services-packages-deleted-delete`, body, { headers });
  }

  // PRICING

  getPricing() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${DOMAIN}/pricing`, { headers });
  }

  updatePricing(pricing_id: number, description: string, amount: number) {
    let headers = this.getHeaders();

    let body = { "precio_id": pricing_id, "descripcion": description, "cantidad": amount };

    return this.http.post<any>(`${DOMAIN}/pricing-update`, body, { headers });
  }

  ////////////////////////////////
  //
  //         FALLBACK DATA
  //
  ////////////////////////////////

  getCategoriesFallback() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${DOMAIN}/taxes-get`, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  updateCategoriesFallback(body: any) {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/taxes-update`, body, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  getTransportsFallback() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${DOMAIN}/transport-get`, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  updateTransportsFallback(body: any) {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/transport-update`, body, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  ////////////////////////////////
  //
  //              API
  //
  ////////////////////////////////

  ///////////////////////
  //
  //   CUSTOMS AGENCY
  //
  ///////////////////////

  addService(service: any, packages: any[], country: string) {
    let headers = this.getHeaders();

    let body = {
      "servicio": service,
      "paquetes": packages
    };

    switch (country) {
      case 'BE':
        return this.http.post<any>(`${C_DOMAIN}/api/registrarPaquetes`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );


      case 'FR':
        return this.http.post<any>(`${DOMAIN}/service-register`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );


      case 'IT':
        return this.http.post<any>(`${C_DOMAIN}/api/registrarPaquetes`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );


      default:
        return this.http.post<any>(`${DOMAIN}/service-register`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );
    }

  }

  updateServicePackages(packages: any[], deletedPackages: any[]) {
    let headers = this.getHeaders();

    let body = { "paquetes": packages, "paquetes_eliminados": deletedPackages };

    return this.http.post<PackagesResponse>(`${DOMAIN}/service-update`, body, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );
  }

  updateServiceStatus(status_id: number, tracking_number: string) {
    let headers = this.getHeaders();

    let body = {
      "status_id": status_id,
      "tracking_number": tracking_number
    };

    return this.http.post<ImportExportResponse>(`${DOMAIN}/service-status-update-local`, body, { headers });
  }

  ///////////////////////
  //
  //         SAT
  //
  ///////////////////////

  getTransports_BE() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${E_DOMAIN}/sat/api/ListadoTransportes.php`, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  getTransports_FR() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${V_DOMAIN}/SAT/API/ListadoTransportes.php`, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  getCategories_BE() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${E_DOMAIN}/sat/api/ListadoCategorias.php`, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );
  }

  getCategories_FR() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${V_DOMAIN}/SAT/API/ListadoCategorias.php`, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );
  }

  getCategories_IT() {
    let headers = this.getHeaders();

    return this.http.get<any>(`${V_DOMAIN}/SAT/API/ListadoCategorias.php`, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );
  }

  submitDUCA(body: any, country: string) {
    let headers = this.getHeaders();

    switch (country) {
      case 'BE':
        return this.http.post<any>(`${E_DOMAIN}/sat/api/RecepcionDuca.php`, body, { headers }).
          pipe(
            timeout(5000 + TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      case 'FR':
        return this.http.post<any>(`${V_DOMAIN}:80/SAT/API/RecepcionDuca.php`, body, { headers }).
          pipe(
            timeout(3000 + TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      case 'IT':
        return this.http.post<any>(`${V_DOMAIN}:80/SAT/API/RecepcionDuca.php`, body, { headers }).
          pipe(
            timeout(5000 + TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      default:
        return this.http.post<any>(`${V_DOMAIN}:80/SAT/API/RecepcionDuca.php`, body, { headers }).
          pipe(
            timeout(5000 + TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );
    }

  }

  consultDUCA(duca_id: number, blanding_id: number, country: string) {
    let headers = this.getHeaders();

    let body = { "idDuca": duca_id }
    let blanding = { "Blanding": blanding_id };

    switch (country) {
      case 'BE':
        return this.http.post<any>(`${E_DOMAIN}/sat/api/ConsultaDucaxBlanding.php`, blanding, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      case 'FR':
        return this.http.post<any>(`${V_DOMAIN}/SAT/API/ConsultaDuca.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      case 'IT':
        return this.http.post<any>(`${V_DOMAIN}/SAT/API/ConsultaDuca.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      default:
        return this.http.post<any>(`${V_DOMAIN}/SAT/API/ConsultaDuca.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );
    }

  }

  payDUCA(duca_id: number, amount: number, receiptNumber: number, country: string) {
    let headers = this.getHeaders();

    let body = {
      "idDuca": duca_id,
      "Monto": amount,
      "Recibo": receiptNumber
    }

    switch (country) {
      case 'BE':
        return this.http.post<any>(`${E_DOMAIN}/sat/api/PagoDuca.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      case 'FR':
        return this.http.post<any>(`${V_DOMAIN}:80/SAT/API/PagoDuca.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      case 'IT':
        return this.http.post<any>(`${V_DOMAIN}:80/SAT/API/PagoDuca.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      default:
        return this.http.post<any>(`${V_DOMAIN}:80/SAT/API/PagoDuca.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );
    }

  }

  ///////////////////////
  //
  //       CUSTOMS
  //
  ///////////////////////

  submitPackagesForVerification(body: any, country: string) {
    let headers = this.getHeaders();

    switch (country) {
      case 'BE':
        return this.http.post<any>(`${F_DOMAIN}/ProyectoCC6/Api/recibir_paquete.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      case 'FR':
        return this.http.post<any>(`${EC_DOMAIN}/PROYECTO/api/agencia_paquete.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      case 'IT':
        return this.http.post<any>(`${EC_DOMAIN}/PROYECTO/api/agencia_paquete.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );

      default:
        return this.http.post<any>(`${EC_DOMAIN}/PROYECTO/api/agencia_paquete.php`, body, { headers }).
          pipe(
            timeout(TIMEOUT), // 1 seconds
            catchError((error) => {

              return throwError(() => error);
            })
          );
    }

  }

  ///////////////////////
  //
  //       LOGS
  //
  ///////////////////////

  logRegistration(action: string, type: string, message: string, country: string) {
    let headers = this.getHeaders();
    let origin = "";
    let destination = "";

    switch (country) {
      case 'BE':
        if (type == "Request") {
          origin = DOMAIN
          destination = C_DOMAIN
        } else {
          origin = C_DOMAIN
          destination = DOMAIN
        }

        break;

      case 'FR':
        if (type == "Request") {
          origin = DOMAIN
          destination = DOMAIN
        } else {
          destination = DOMAIN
          origin = DOMAIN
        }

        break;

      case 'IT':

        if (type == "Request") {
          origin = DOMAIN
          destination = C_DOMAIN
        } else {
          origin = C_DOMAIN
          destination = DOMAIN
        }

        break;

    }

    let body = {
      "origin": origin.slice(7),
      "destination": destination.slice(7),
      "action": action,
      "type": type,
      "message": message
    }

    return this.http.post<any>(`${DOMAIN}/logs-registration`, body, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  logVerification(action: string, type: string, message: string, country: string) {
    let headers = this.getHeaders();
    let origin = "";
    let destination = "";

    switch (country) {
      case 'BE':
        if (type == "Request") {
          origin = DOMAIN
          destination = F_DOMAIN
        } else {
          origin = F_DOMAIN
          destination = DOMAIN
        }

        break;

      case 'FR':
        if (type == "Request") {
          origin = DOMAIN
          destination = EC_DOMAIN
        } else {
          origin = EC_DOMAIN
          destination = DOMAIN
        }

        break;

      case 'IT':

        if (type == "Request") {
          origin = DOMAIN
          destination = EC_DOMAIN
        } else {
          origin = EC_DOMAIN
          destination = DOMAIN
        }

        break;

    }

    let body = {
      "origin": origin.slice(7),
      "destination": destination.slice(7),
      "action": action,
      "type": type,
      "message": message
    }

    return this.http.post<any>(`${DOMAIN}/logs-verification`, body, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  logDUCASubmition(action: string, type: string, message: string, country: string) {
    let headers = this.getHeaders();
    let origin = "";
    let destination = "";

    switch (country) {
      case 'BE':
        if (type == "Request") {
          origin = DOMAIN
          destination = E_DOMAIN
        } else {
          origin = E_DOMAIN
          destination = DOMAIN
        }

        break;

      case 'FR':
        if (type == "Request") {
          origin = DOMAIN
          destination = V_DOMAIN
        } else {
          origin = V_DOMAIN
          destination = DOMAIN
        }

        break;

      case 'IT':

        if (type == "Request") {
          origin = DOMAIN
          destination = V_DOMAIN
        } else {
          origin = V_DOMAIN
          destination = DOMAIN
        }

        break;

    }

    let body = {
      "origin": origin.slice(7),
      "destination": destination.slice(7),
      "action": action,
      "type": type,
      "message": message
    }

    return this.http.post<any>(`${DOMAIN}/logs-duca-submition`, body, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  logPayment(action: string, type: string, message: string, country: string) {
    let headers = this.getHeaders();
    let origin = "";
    let destination = "";

    switch (country) {
      case 'BE':
        if (type == "Request") {
          origin = DOMAIN
          destination = E_DOMAIN
        } else {
          origin = E_DOMAIN
          destination = DOMAIN
        }

        break;

      case 'FR':
        if (type == "Request") {
          origin = DOMAIN
          destination = V_DOMAIN
        } else {
          origin = V_DOMAIN
          destination = DOMAIN
        }

        break;

      case 'IT':

        if (type == "Request") {
          origin = DOMAIN
          destination = V_DOMAIN
        } else {
          origin = V_DOMAIN
          destination = DOMAIN
        }

        break;

    }

    let body = {
      "origin": origin.slice(7),
      "destination": destination.slice(7),
      "action": action,
      "type": type,
      "message": message
    }

    return this.http.post<any>(`${DOMAIN}/logs-payment`, body, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  // GET LOGS

  getLogsRegistration() {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/logs-registration-get`, null, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  getLogsVerification() {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/logs-verification-get`, null, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  getLogsDUCASubmition() {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/logs-duca-submition-get`, null, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  getLogsPayments() {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/logs-payment-get`, null, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );

  }

  // GET ROLE IP

  getRoleIP() {
    let headers = this.getHeaders();

    return this.http.post<any>(`${DOMAIN}/role-ip-get`, null, { headers }).
      pipe(
        timeout(TIMEOUT), // 1 seconds
        catchError((error) => {

          return throwError(() => error);
        })
      );
  }

}
