import { Component } from '@angular/core';
import { Toolbar } from "../toolbar/toolbar";
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-overview',
  imports: [Toolbar, MatButtonModule],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class Overview {

}
