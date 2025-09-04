import { Component, computed, inject } from '@angular/core';
//import { StateService } from '../../services/state.service';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
//import { SessionService } from '../../services/session.service';

@Component({
  selector: 'app-toolbar',
  imports: [MatIconModule],
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss'
})
export class ToolbarComponent {
  //private status = inject(StateService);
  private router = inject(Router);
  //private session = inject(SessionService);

  
  getEmail() {
    /*
    const data = this.session.getSession();
    const jsonString = (data != null)? data : "{}";
    const json = JSON.parse(jsonString);

    return (json.email != undefined)? json.email : "";
    */
  }
    

  logout() {
    //this.status.logout();
    //this.session.endSession();
  }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }

}
