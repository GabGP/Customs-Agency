import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalService {
  private authKey = 'customsAgencyAuthKey';

  // Account Authentication

  setCurrentUser(user_id: number, email: string) {
    const user = { user_id : user_id.toString(), email: email}
    localStorage.setItem(this.authKey, JSON.stringify(user));
  }

  getCurrentUser() {
    return localStorage.getItem(this.authKey);
  }

  removeCurrentUser() {
    localStorage.removeItem(this.authKey);
  }

  isAuthenticated() {
    return (this.getCurrentUser() != null)? true : false; 
  }

  // Local Storage

  setLocalData(key: string, value: string) {
    localStorage.setItem(key, value);
  }

  getLocalData(key: string) {
    return localStorage.getItem(key);
  }

  removeLocalData(key: string) {
    return localStorage.removeItem(key);
  }

  deleteData() {
    // This deletes all the local storage, so use it carefully
    return localStorage.clear()
  }

}
