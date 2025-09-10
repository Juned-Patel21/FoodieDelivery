export  class MenuItem {
  id: number;
  name: string;
  price: number;
image: any;
 //image: any;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}
