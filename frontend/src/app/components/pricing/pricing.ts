import { Component, computed, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BackendService } from '../../services/backend';
import { StateService } from '../../services/state';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from "@angular/forms";
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmationDialog } from '../../dialogs/confirmation-dialog/confirmation-dialog';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { LocalService } from '../../services/local';

@Component({
  selector: 'app-pricing',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatDialogModule,
    MatCardModule
  ],
  templateUrl: './pricing.html',
  styleUrl: './pricing.scss'
})
export class PricingComponent {
  private backend = inject(BackendService);
  private status = inject(StateService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private local = inject(LocalService);

  // SIGNAl
  adminView = computed(() => this.status.status().adminView);
  pricing = signal([]);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

  // Table Attributes
  displayedColumns = ['precio_id', 'descripcion', 'cantidad', 'extra', 'edit'];
  description: string = "";
  amount: number | null = null;

  resetAttributes() {
    this.amount = null;
    this.description = "";
  }

  // Edit States

  onEditMode = false;
  elementToEdit: number | null = null;

  editModeOn(status_id: number) {
    this.onEditMode = true;
    this.elementToEdit = status_id;
  }

  editModeOff() {
    this.onEditMode = false;
    this.elementToEdit = null;
  }

  ngOnInit(): void {

    this.backend.getPricing().subscribe(x => {
      //console.log(`Pricing: ${JSON.stringify(x)}`);

      this.pricing.set([]); // Clear

      if (x.data != null) {
        this.pricing.set(x.data);
      }

    });

  }

  refreshTable() {

    this.backend.getPricing().subscribe(x => {
      //console.log(`Pricing: ${JSON.stringify(x)}`);

      this.pricing.set([]); // clear

      if (x.data != null) {
        this.pricing.set(x.data);
      }

    });

  }

  updatePricing(new_description: string, new_amount: number | null, old_description: string, old_amount: number, pricing_id: number) {
    // If the new attribute is empty, then use the old value
    let description = (new_description == '') ? old_description : new_description;
    let amount = (new_amount == null) ? old_amount : new_amount;
    
    const dialogRef = this.dialog.open(ConfirmationDialog);

    dialogRef.afterClosed().subscribe(dialogResult => {

      if (dialogResult == true) {
        // If any new attribute contains a non-empty value, then there has to be an update.
        if (new_amount != 0 || new_description != '') {

          this.backend.updatePricing(pricing_id, description, amount).subscribe(x => {
            //console.log(`Pricing: ${JSON.stringify(x)}`);

            switch (x.status) {
              case 1:
                console.log("ERROR! The pricing couldn't be updated.");
                //console.log(x);
                break;

              default:
                //console.log(x); // Success
                this.refreshTable();
                break;
            }

          });

        }

      }
    });

    this.editModeOff();
    this.resetAttributes();

  }

}