import { Routes } from '@angular/router';
import { ImportExport } from './components/import-export/import-export';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'import_export' },
    { path: 'import_export', component: ImportExport }
];
