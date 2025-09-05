import { Component } from '@angular/core';
import { ToolbarComponent } from "../toolbar/toolbar.component";
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-overview',
  imports: [ToolbarComponent, MatButtonModule],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class Overview {

}
