import { Routes } from '@angular/router';
import { ImportExport } from './components/import-export/import-export';
import { Overview } from './components/overview/overview';
import { Login } from './components/user/login/login';
import { Signup } from './components/user/signup/signup';
import { Account } from './components/user/account/account';
import { Countries } from './components/countries/countries';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'usr/login' }, // Add the landing page later
    { path: 'usr/login', component: Login },
    { path: 'usr/signup', component: Signup },
    { path: 'usr/account', component: Account },
    { path: 'overview', component: Overview },
    { path: 'countries', component: Countries },
    { path: 'import_export', component: ImportExport }
];
