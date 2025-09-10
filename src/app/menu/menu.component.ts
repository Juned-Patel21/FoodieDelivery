import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MenuItem } from '../restaurant-dash-board.service';

interface Items {
image: any;
  id: number;
  name: string;
  price: number;
}

interface MenuItems {
  restaurantId: number;
  items: Items[];
}

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  standalone:false,
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  restaurantName!: string;
  menuItems: Items[] = [];

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const restaurantId = +idParam;
      this.http.get<MenuItems[]>('http://localhost:3000/menus').subscribe(data => {
        const menu = data.find(m => m.restaurantId === restaurantId);
        if (menu) {
          this.menuItems = menu.items;
        }
      });
    }
  }

  addToCart(item: MenuItem): void {
  alert('Added to cart:'+ item);
  // You can push to a cart array or trigger a service call here
}

}