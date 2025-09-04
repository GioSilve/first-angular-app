import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'first-angular-app';
  rootName = 'Gio';
  rootItems = ['Apples', 'Bananas', 'Cherries'];

  onNameChanged(newName: string) {
    this.rootName = newName;
  }

  onAddedItem(newItem: string) {
    this.rootItems = [...this.rootItems, newItem];
    console.log(this.rootItems);
  }
}
