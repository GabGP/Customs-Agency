import { Component, computed, inject } from '@angular/core';
import { ToolbarComponent } from "../toolbar/toolbar";
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { BackendService } from '../../services/backend';
import { StateService } from '../../services/state';
import { Router } from '@angular/router';
import { LocalService } from '../../services/local';

@Component({
  selector: 'app-import-export',
  imports: [
    ToolbarComponent,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDialogModule,
    MatCardModule
  ],
  templateUrl: './import-export.html',
  styleUrl: './import-export.scss'
})
export class ImportExportComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private local = inject(LocalService);

  // Signal
  services = computed(() => this.status.status().services);

  // Table Attributes
  displayedColumns = ['tracking', 'packages', 'origin', 'destination', 'status'];

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  ngOnInit(): void {

    this.status.clearServicesTable();

    this.backend.getServicesSummary(this.getUserID()).subscribe(x => {
      //console.log(`States: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! Services couldn't be retrieved");
          //console.log(x);
          break;

        case 2:
          //console.log(x); // No services
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateServicesTable(x.data);
          }
          break;
      }

    });

  }

  // ADD REFRESH BUTTON

  refreshTable() {

    this.backend.getStates().subscribe(x => {
      //console.log(`Status: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! States couldn't be retrieved");
          //console.log(x);
          this.status.clearStatesTable(); // Clear
          break;

        case 2:
          //console.log(x); // No tasks
          this.status.clearStatesTable(); // Clear
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateServicesTable(x.data);
          }
          break;
      }

    });

  }

  // Enter Package View

  enterPackageView(tracking_number: string) {
    this.goTo(`services/view?tn=${tracking_number}`);
  }

}