import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent {
  @Input() items: string[] = [];
  @Output() addedItem = new EventEmitter<string>();
  cartInput = '';

  onButtonClick() {
    if (this.cartInput) {
      this.addedItem.emit(this.cartInput);
      this.cartInput = '';
    }
  }
}
