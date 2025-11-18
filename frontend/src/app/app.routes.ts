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
import { PackageDeletedComponent } from './components/import-export/package-deleted/package-deleted';
import { TaxesComponent } from './components/taxes/taxes';
import { PricingComponent } from './components/pricing/pricing';
import { LogsComponent } from './components/logs/logs';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'usr/login' }, // Add the landing page later
    { path: 'usr/login', component: LoginComponent },
    { path: 'usr/signup', component: SignupComponent },
    { path: 'usr/account', component: AccountComponent },
    { path: 'menu', component: OverviewComponent },
    { path: 'countries', component: CountriesComponent },
    { path: 'taxes', component: TaxesComponent },
    { path: 'pricing', component: PricingComponent },
    { path: 'services', component: ImportExportComponent },
    { path: 'services/register', component: PackageRegistrationComponent},
    { path: 'services/view', component: PackageViewComponent},
    { path: 'services/packages-deleted', component: PackageDeletedComponent},
    { path: 'status', component: StatusComponent },
    { path: 'logs', component: LogsComponent }
];
