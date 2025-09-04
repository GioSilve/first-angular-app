import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  title = 'Dashboard Page';
  loadState = 'loading';

  onButtonClick() {
    this.loadState = 'finished';
  }
}
