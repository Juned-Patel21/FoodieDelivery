import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { MenuComponent } from './menu/menu.component';
import { RMenuComponent } from './restaurant-dash-board/restaurant-dash-board.component';
import { RestaurantComponent } from './restaurant/restaurant.component';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
//import { NavbarComponent } from './navbar/navbar.component';
//import { RestuaurantMenuComponent } from './restuaurant-menu/restuaurant-menu.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    MenuComponent,
    RMenuComponent,
    RestaurantComponent,
  //  NavbarComponent,
   // RestuaurantMenuComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule,
    FormsModule, ReactiveFormsModule,
   // RMenuComponent
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
