import { Routes } from '@angular/router';
import { ImportExportComponent } from './components/import-export/import-export';
import { OverviewComponent } from './components/overview/overview';
import { LoginComponent } from './components/user/login/login';
import { SignupComponent } from './components/user/signup/signup';
import { AccountComponent } from './components/user/account/account';
import { CountriesComponent } from './components/countries/countries';
import { StatusComponent } from './components/status/status';
import { PackageRegistrationComponent } from './components/import-export/package-registration/package-registration';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'usr/login' }, // Add the landing page later
    { path: 'usr/login', component: LoginComponent },
    { path: 'usr/signup', component: SignupComponent },
    { path: 'usr/account', component: AccountComponent },
    { path: 'overview', component: OverviewComponent },
    { path: 'countries', component: CountriesComponent },
    { path: 'import_export', component: ImportExportComponent },
    { path: 'import_export/registration', component: PackageRegistrationComponent},
    { path: 'status', component: StatusComponent }
];
