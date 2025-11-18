import { Component, computed, effect, inject, signal } from '@angular/core';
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
import { MatTooltipModule } from '@angular/material/tooltip';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-import-export',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDialogModule,
    MatCardModule,
    MatTooltipModule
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
  adminView = computed(() => this.status.status().adminView);

  deletedPackagesCount = signal(0);

  // Table Attributes
  displayedColumns = ['blanding', 'type', 'origin', 'destination', 'packages', 'status', 'time'];

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  getUserID() {
    const data = this.local.getCurrentUser();
    const jsonString = data != null ? data : '{}';
    const json = JSON.parse(jsonString);

    return json.user_id != undefined ? json.user_id.valueOf() : 0;
  }

  constructor() {

    effect(() => {

      if (this.adminView()) {

        this.backend.getServicesSummaryAdmin().subscribe(x => {
          // console.log(`Services: ${JSON.stringify(x)}`);

          switch (x.status) {
            case 1:
              console.log("ERROR! Services couldn't be retrieved");
              this.status.clearServicesTable();
              //console.log(x);
              break;

            case 2:
              //console.log(x); // No services
              this.status.clearServicesTable();
              break;

            default:
              //console.log(x); // Success

              if (x.data != null) {
                this.status.updateServicesTable(x.data);
              }
              break;
          }

        });

        this.backend.getDeletedPackagesCountAdmin().subscribe(x => {
          if (x.data != null) {
            this.deletedPackagesCount.set(x.data);
          }
        });

      } else {

        this.backend.getUserInformation(this.getUserID()).subscribe(x => {

          if (x.data != null) {
            let documentID = x.data[0].documento_id;

            this.backend.getServicesSummary(documentID).subscribe(x => {
              // console.log(`States: ${JSON.stringify(x)}`);

              switch (x.status) {
                case 1:
                  console.log("ERROR! Services couldn't be retrieved");
                  this.status.clearServicesTable();
                  //console.log(x);
                  break;

                case 2:
                  //console.log(x); // No services
                  this.status.clearServicesTable();
                  break;

                default:
                  //console.log(x); // Success

                  if (x.data != null) {
                    this.status.updateServicesTable(x.data);
                  }
                  break;
              }

            });

            this.backend.getDeletedPackagesCount(documentID).subscribe(x => {
              if (x.data != null) {
                this.deletedPackagesCount.set(x.data);
              }
            });
          }


        });

      }

    });
  }

  refreshTable(): void {

    if (this.adminView()) {

      this.backend.getServicesSummaryAdmin().subscribe(x => {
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

      this.backend.getDeletedPackagesCountAdmin().subscribe(x => {
        if (x.data != null) {
          this.deletedPackagesCount.set(x.data);
        }
      });

    } else {

      this.backend.getUserInformation(this.getUserID()).subscribe(x => {

        if (x.data != null) {
          let documentID = x.data[0].documento_id;

          this.backend.getServicesSummary(documentID).subscribe(x => {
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

          this.backend.getDeletedPackagesCount(documentID).subscribe(x => {
            if (x.data != null) {
              this.deletedPackagesCount.set(x.data);
            }
          });
        }


      });

    }

  }

  // Enter Package View

  enterPackageView(tracking_number: string) {
    this.goTo(`services/view?tn=${tracking_number}`);
  }

  formatTime(time: string) {
    let date = new DatePipe('en-US').transform(
      time,
      'dd.MM.yyyy HH:mm:ss'
    );

    return date;
  }

}