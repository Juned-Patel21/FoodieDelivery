//import { MenuItem } from "../../rOwner/r-menu.service";

import { MenuItem } from "../restaurant.service";

export default class Menu {
    itemid! : string;
   // restaurantId!: string;
    itemName! : string;
 //   description! : string;
    price! : number;
 //   availability! : boolean;
    id! : string;
    name!: string;
   restaurantId!: number;
   items!: MenuItem[];

    constructor(name:string,itemid : string, restaurantId : string, itemName : string, description : string, price : number, availability : boolean, id : string) {
        this.itemid = itemid;
       // this.restaurantId = restaurantId;
        this.itemName = itemName;
     //   this.description = description;
        this.price = price;
      //  this.availability = availability;
        this.id = id;
        this.name=name;
    }
}