import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CountriesResponse, ImportExportPackagesResponse, ImportExportResponse, ImportExportStatusResponse, PackagesResponse, UsersResponse } from '../models/response.model';

const DOMAIN = "http://26.94.87.242:3333"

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

  // PACKAGES

  getPackages(user_id: number) {
    let headers = this.getHeaders();

    let body = { "usuario_id": user_id };

    return this.http.post<PackagesResponse>(`${DOMAIN}/packages-get`, body, { headers });
  }

  deletePackage(package_id: number) {
    let headers = this.getHeaders();

    let body = { "id": package_id };

    return this.http.post<PackagesResponse>(`${DOMAIN}/package-delete`, body, { headers });
  }

  // IMPORT EXPORT

  getService(tracking_number: string) {
    let headers = this.getHeaders();

    let body = { "tracking_number": tracking_number };

    return this.http.post<ImportExportResponse>(`${DOMAIN}/service-get`, body, { headers });
  }

  deleteService(tracking_number: string) {
    let headers = this.getHeaders();

    let body = { "tracking_number": tracking_number };

    return this.http.post<ImportExportResponse>(`${DOMAIN}/service-delete`, body, { headers });
  }

  // IMPORT EXPORT PACKAGES

  getPackagesFromServiceAdmin(tracking_number: string) {
    let headers = this.getHeaders();

    return this.http.get<ImportExportPackagesResponse>(`${DOMAIN}/package-service-get-admin/${tracking_number}`, { headers });
  }

  getPackagesFromService(tracking_number: string, user_id: number) {
    let headers = this.getHeaders();

    return this.http.get<ImportExportPackagesResponse>(`${DOMAIN}/package-service-get/${tracking_number}/${user_id}`, { headers });
  }

  deletePackagesFromService(tracking_number: string) {
    let headers = this.getHeaders();

    let body = { "tracking_number": tracking_number };

    return this.http.post<ImportExportPackagesResponse>(`${DOMAIN}/package-service-delete`, body, { headers });
  }

  getServicesSummary(user_id: number) {
    let headers = this.getHeaders();

    let body = { "usuario_id": user_id };

    return this.http.post<ImportExportPackagesResponse>(`${DOMAIN}/services-summary`, body, { headers });
  }

  getServicesSummaryAdmin() {
    let headers = this.getHeaders();

    return this.http.get<ImportExportPackagesResponse>(`${DOMAIN}/services-summary-admin`, { headers });
  }

  ////////////////////////////////
  // API
  ////////////////////////////////

  //// Customs Agency

  // ME

  // Service Creation

  addService(tracking_number: string, document_id: number, transport: number, country_origin: string, country_destination: string, service_type: number, status_id: number) {
    let headers = this.getHeaders();

    let body = {
      "tracking_number": tracking_number,
      "documento_id": document_id,
      "transporte": transport,
      "exp_imp": service_type,
      "pais_origen": country_origin,
      "pais_destino": country_destination,
      "status_id": status_id
    };

    return this.http.post<ImportExportResponse>(`${DOMAIN}/service-add`, body, { headers });
  }

  addPackage(user_id: number, description: string, units: number, weight: number, volume: number, price: number, category: number) {
    let headers = this.getHeaders();

    let body = {
      "usuario_id": user_id,
      "descripcion": description,
      "unidades": units,
      "peso_kg": weight,
      "volumen_m3": volume,
      "precio_cont_$": price,
      "categoria": category
    };

    return this.http.post<PackagesResponse>(`${DOMAIN}/package-add`, body, { headers });
  }

  addPackageToService(tracking_number: string, package_id: number) {
    let headers = this.getHeaders();

    let body = {
      "tracking_number": tracking_number,
      "paquete_id": package_id
    };

    return this.http.post<ImportExportPackagesResponse>(`${DOMAIN}/package-service-add`, body, { headers });
  }

  // Service Update

  updatePackage(description: string, units: number, weight: number, volume: number, price: number, category: number, package_id: number) {
    let headers = this.getHeaders();

    let body = {
      "descripcion": description,
      "unidades": units,
      "peso_kg": weight,
      "volumen_m3": volume,
      "precio_cont_$": price,
      "categoria": category,
      "id": package_id
    };

    return this.http.post<PackagesResponse>(`${DOMAIN}/package-update`, body, { headers });
  }

  // Update Service Status

  updateServiceStatus(status_id: number, tracking_number: string) {
    let headers = this.getHeaders();

    let body = {
      "status_id": status_id,
      "tracking_number": tracking_number
    };

    return this.http.post<ImportExportResponse>(`${DOMAIN}/service-update`, body, { headers });
  }

  //// SAT

  getTransports() {
    let headers = this.getHeaders();

    return this.http.get<any>('http://26.219.226.168/SAT/API/ListadoTransportes.php', { headers });
  }

  getCategories() {
    let headers = this.getHeaders();

    return this.http.get<any>('http://26.219.226.168/SAT/API/ListadoCategorias.php', { headers });
  }

  submitDUCA(body: any) {
    let headers = this.getHeaders();

    return this.http.post<any>('http://26.219.226.168:80/SAT/API/RecepcionDuca.php', body, { headers });
  }

  //// Customs



}
