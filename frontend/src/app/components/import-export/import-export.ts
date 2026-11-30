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

  services = computed(() => this.status.status().services);
  adminView = computed(() => this.status.status().adminView);

  deletedPackagesCount = signal(0);
  searchQuery = signal('');
  statusFilter = signal<'all' | 'pending' | 'completed'>('all');

  filteredServices = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const filter = this.statusFilter();

    return this.services().filter(item => {
      const statusText = String(item.status ?? '').toLowerCase();
      const isCompleted = statusText.includes('complet');

      if (filter === 'pending' && isCompleted) return false;
      if (filter === 'completed' && !isCompleted) return false;

      if (!q) return true;
      const haystack = [
        item.blanding,
        item.pais_origen,
        item.pais_destino,
        item.status,
        item.service_type == 0 ? 'export' : 'import'
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  });

  pendingCount = computed(
    () => this.services().filter(i => !String(i.status ?? '').toLowerCase().includes('complet')).length
  );
  completedCount = computed(
    () => this.services().filter(i => String(i.status ?? '').toLowerCase().includes('complet')).length
  );

  displayedColumns = ['blanding', 'packages', 'type', 'origin', 'destination', 'status', 'time'];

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
      this.loadServices(this.adminView());
    });
  }

  private loadServices(isAdmin: boolean) {
    if (isAdmin) {
      this.backend.getServicesSummaryAdmin().subscribe(x => {
        if (x.status === 1 || x.status === 2) {
          this.status.clearServicesTable();
        } else if (x.data != null) {
          this.status.updateServicesTable(x.data);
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
          const documentID = x.data[0].documento_id;

          this.backend.getServicesSummary(documentID).subscribe(res => {
            if (res.status === 1 || res.status === 2) {
              this.status.clearServicesTable();
            } else if (res.data != null) {
              this.status.updateServicesTable(res.data);
            }
          });

          this.backend.getDeletedPackagesCount(documentID).subscribe(res => {
            if (res.data != null) {
              this.deletedPackagesCount.set(res.data);
            }
          });
        }
      });
    }
  }

  refreshTable(): void {
    this.loadServices(this.adminView());
  }

  enterPackageView(tracking_number: string) {
    this.goTo(`services/view?tn=${tracking_number}`);
  }

  getStatusChipClass(statusLabel: string): string {
    const s = String(statusLabel ?? '').toLowerCase();
    if (s.includes('complet')) return 'chip-green';
    if (s.includes('duca')) return 'chip-blue';
    if (s.includes('verif') || s.includes('pay')) return 'chip-amber';
    return 'chip-slate';
  }

  formatTime(time: string) {
    return new DatePipe('en-US').transform(time, 'dd.MM.yyyy HH:mm');
  }
}
