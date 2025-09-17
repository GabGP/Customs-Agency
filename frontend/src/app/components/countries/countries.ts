import { Component } from '@angular/core';
import { ToolbarComponent } from '../toolbar/toolbar';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-countries',
  imports: [ToolbarComponent, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './countries.html',
  styleUrl: './countries.scss'
})
export class CountriesComponent {
  displayedColumns = ['code_iso', 'name', 'edit', 'delete'];
  dataSource = ELEMENT_DATA;
}

export interface PeriodicElement {
  name: string;
  position: number;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Hydrogen'},
  {position: 2, name: 'Helium'},
  {position: 3, name: 'Lithium'},
  {position: 4, name: 'Beryllium'},
  {position: 5, name: 'Boron'},
  {position: 6, name: 'Carbon'},
  {position: 7, name: 'Nitrogen'},
  {position: 8, name: 'Oxygen'},
  {position: 9, name: 'Fluorine'},
  {position: 10, name: 'Neon'}
];
