import { Component } from '@angular/core';
import { random } from 'lodash';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'first-angular-app';
  rootName = 'Gio';
  rootItems: string[] = [];
  number = 0;

  onNameChanged(newName: string) {
    this.rootName = newName;
  }

  onAddedItem(newItem: string) {
    this.rootItems = [...this.rootItems, newItem];
    console.log(this.rootItems);
  }

  onRandomButtonClick() {
    this.number = random(1, 100);
  }
}
