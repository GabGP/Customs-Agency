import { Routes } from '@angular/router';
import { ImportExport } from './components/import-export/import-export';
import { Overview } from './components/overview/overview';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'overview' },
    { path: 'overview', component: Overview },
    { path: 'import_export', component: ImportExport }
];
