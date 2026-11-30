import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'usr/login' },
  {
    path: 'usr/login',
    loadComponent: () => import('./components/user/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'usr/signup',
    loadComponent: () => import('./components/user/signup/signup').then(m => m.SignupComponent)
  },
  {
    path: 'usr/account',
    loadComponent: () => import('./components/user/account/account').then(m => m.AccountComponent)
  },
  {
    path: 'menu',
    loadComponent: () => import('./components/overview/overview').then(m => m.OverviewComponent)
  },
  {
    path: 'countries',
    loadComponent: () => import('./components/countries/countries').then(m => m.CountriesComponent)
  },
  {
    path: 'taxes',
    loadComponent: () => import('./components/taxes/taxes').then(m => m.TaxesComponent)
  },
  {
    path: 'pricing',
    loadComponent: () => import('./components/pricing/pricing').then(m => m.PricingComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./components/import-export/import-export').then(m => m.ImportExportComponent)
  },
  {
    path: 'services/register',
    loadComponent: () =>
      import('./components/import-export/package-registration/package-registration').then(
        m => m.PackageRegistrationComponent
      )
  },
  {
    path: 'services/view',
    loadComponent: () =>
      import('./components/import-export/package-view/package-view').then(m => m.PackageViewComponent)
  },
  {
    path: 'services/packages-deleted',
    loadComponent: () =>
      import('./components/import-export/package-deleted/package-deleted').then(
        m => m.PackageDeletedComponent
      )
  },
  {
    path: 'status',
    loadComponent: () => import('./components/status/status').then(m => m.StatusComponent)
  },
  {
    path: 'logs',
    loadComponent: () => import('./components/logs/logs').then(m => m.LogsComponent)
  },
  {
    path: 'logs/logs-information',
    loadComponent: () =>
      import('./components/logs/logs-information/logs-information').then(
        m => m.LogsInformationComponent
      )
  },
  {
    path: 'logs/logs-registration',
    loadComponent: () =>
      import('./components/logs/logs-registration/logs-registration').then(
        m => m.LogsRegistrationComponent
      )
  },
  {
    path: 'logs/logs-verification',
    loadComponent: () =>
      import('./components/logs/logs-verification/logs-verification').then(
        m => m.LogsVerificationComponent
      )
  },
  {
    path: 'logs/logs-duca-submition',
    loadComponent: () =>
      import('./components/logs/logs-duca-submition/logs-duca-submition').then(
        m => m.LogsDucaSubmitionComponent
      )
  },
  {
    path: 'logs/logs-payment',
    loadComponent: () =>
      import('./components/logs/logs-payments/logs-payments').then(m => m.LogsPaymentsComponent)
  },
  {
    path: 'service-information',
    loadComponent: () =>
      import('./components/overview/service-information/service-information').then(
        m => m.ServiceInformationComponent
      )
  }
];
