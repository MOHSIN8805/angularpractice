import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './component/product/product';
import { Category } from "./components/category/category";
import { User } from "./components/user/user";
import { Demo } from './demo/demo';
import { Demo1 } from "./components/demo1/demo1";
import { orders } from "./components/Order/Order";
import { cart } from "./cart/cart";

@Component({
  selector: 'app-root',
  imports: [Product, Category, User, Demo, Demo1, orders, cart],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-app');
}
