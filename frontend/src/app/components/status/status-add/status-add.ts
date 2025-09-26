import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { BackendService } from '../../../services/backend';
import { StateService } from '../../../services/state';

@Component({
  selector: 'app-status-add',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatSelectModule
  ],
  templateUrl: './status-add.html',
  styleUrl: './status-add.scss'
})
export class StatusAdd {
  private backend = inject(BackendService);
  private status = inject(StateService);

  // Table Attributes

  status_id: number | null = null;
  description: string = "";

  resetAttributes() {
    this.status_id = null;
    this.description = "";
  }

  // Form Actions

  addingStatus = false;

  enterStatusForm() {
    this.addingStatus = true;
  }

  exitStatusForm() {
    this.addingStatus = false;
    this.resetAttributes();
  }

  refreshTable() {

    this.backend.getStates().subscribe(x => {
      //console.log(`Tasks: ${JSON.stringify(x)}`);

      switch (x.status) {
        case 1:
          console.log("ERROR! States couldn't be retrieved");
          //console.log(x);
          this.status.clearCountriesTable(); // Clear
          break;

        case 2:
          //console.log(x); // No tasks
          this.status.clearCountriesTable(); // Clear
          break;

        default:
          //console.log(x); // Success

          if (x.data != null) {
            this.status.updateStatesTable(x.data);
          }
          break;
      }

    });

  }

  addNewStatus(new_status_id: number | null, new_description: string) {
    let status_id = (new_status_id != null) ?  new_status_id : 0;

    this.backend.addStatus(status_id, new_description).subscribe(x => {

      if (x.status != 0) {
        console.log("ERROR! Status couldn't be added");

      } else {
        // Success!
        this.refreshTable();
        this.resetAttributes();
      }

    });

    this.exitStatusForm();

  }

}
