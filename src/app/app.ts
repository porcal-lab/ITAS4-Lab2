import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from './product-card/product-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './app.html'
})
export class App {
  cartCount = 0;

  product = {
    name: 'Wireless Mouse',
    price: 12999,
    stock: 10,
    image: 'assets/images/nubia.png'
  };

  addToCart() {
    if (this.product.stock > 0) {
      this.cartCount++;
      this.product.stock--;
    }
  }
}
