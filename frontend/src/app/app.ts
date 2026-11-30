import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ToolbarComponent } from './components/toolbar/toolbar';
import { FooterComponent } from './components/footer/footer';
import { LocalService } from './services/local';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToolbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Customs Agency');
  private router = inject(Router);
  private local = inject(LocalService);

  railCollapsed = signal(false);

  toggleRail() {
    this.railCollapsed.update(v => !v);
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

  isAuthenticated() {
    return this.local.isAuthenticated();
  }
}
