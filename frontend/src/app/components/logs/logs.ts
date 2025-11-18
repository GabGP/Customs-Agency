import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { LocalService } from '../../services/local';
import { StateService } from '../../services/state';

@Component({
  selector: 'app-logs',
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
  templateUrl: './logs.html',
  styleUrl: './logs.scss'
})
export class LogsComponent {
  private status = inject(StateService);
  private router = inject(Router);
  private local = inject(LocalService);

  // SIGNAl
  adminView = computed(() => this.status.status().adminView);

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }

}
