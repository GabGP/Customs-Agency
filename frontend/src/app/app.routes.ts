import { Routes } from '@angular/router';
import { ImportExportComponent } from './components/import-export/import-export';
import { OverviewComponent } from './components/overview/overview';
import { LoginComponent } from './components/user/login/login';
import { SignupComponent } from './components/user/signup/signup';
import { AccountComponent } from './components/user/account/account';
import { CountriesComponent } from './components/countries/countries';
import { StatusComponent } from './components/status/status';
import { PackageRegistrationComponent } from './components/import-export/package-registration/package-registration';
import { PackageViewComponent } from './components/import-export/package-view/package-view';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'usr/login' }, // Add the landing page later
    { path: 'usr/login', component: LoginComponent },
    { path: 'usr/signup', component: SignupComponent },
    { path: 'usr/account', component: AccountComponent },
    { path: 'overview', component: OverviewComponent },
    { path: 'countries', component: CountriesComponent },
    { path: 'services', component: ImportExportComponent },
    { path: 'services/register', component: PackageRegistrationComponent},
    { path: 'services/view', component: PackageViewComponent},
    { path: 'status', component: StatusComponent }
];
