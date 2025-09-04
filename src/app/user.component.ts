import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-user',
  template: `
    <h1>Welcome to first custom component!</h1>
    <p>
      Insert name:
      <!-- <input type="text" [(ngModel)]="name" /> -->
      <input type="text" (input)="onUserInput($event)" [value]="name" />
    </p>
    <p>Welcome {{ name }}</p>
    <app-user-detail></app-user-detail>
  `,
})
export class UserComponent {
  @Input() name = 'Default Name';
  @Output() nameChanged = new EventEmitter<string>();

  onUserInput(event: any) {
    this.nameChanged.emit(event.target.value);
  }
}
