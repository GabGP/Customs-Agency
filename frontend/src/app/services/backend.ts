import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CountriesResponse, UsersResponse } from '../models/response.model';

const DOMAIN = "http://localhost:3333"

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


}
