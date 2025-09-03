import { Component } from '@angular/core';

@Component({
  selector: 'app-user',
  template: `
    <h1>Welcome to first custom component!</h1>
    <p>
      Insert name:
      <input type="text" (input)="onUserInput($event)" [value]="name" />
    </p>
    <p>Welcome {{ name }}</p>
  `,
})
export class UserComponent {
  name: string = 'Gio';

  onUserInput(event: any) {
    this.name = event.target.value;
  }
}
