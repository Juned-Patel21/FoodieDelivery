import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, switchMap } from 'rxjs';

export interface MenuItem {
  id: number;
  name: string;
  price: number;
 // image:string;
}

export interface Menu {
  id: number;
 restaurantId: number;
  items: MenuItem[];
}

@Injectable({
  providedIn: 'root'
})
export class RMenuService {
  // addMenuItems(restaurantId: number, newItem: MenuItem) {
  //   throw new Error('Method not implemented.');
  // }
  private apiUrl = 'http://localhost:3000/menus';

  constructor(private http: HttpClient) {}

  getMenuByRestaurantId(id: number): Observable<MenuItem[]> {
    return this.http.get<Menu[]>(this.apiUrl).pipe(
      map((menus: Menu[]) => {
        const menu = menus.find(m => m.restaurantId == id);
        return menu ? menu.items : [];
      })
    );
  }

  getUpdatedMenu(restaurantId: number, newItem: MenuItem): Observable<Menu> {
  return this.http.get<Menu[]>(this.apiUrl).pipe(
    map(menus => {
      const menu = menus.find(m => m.restaurantId == restaurantId);
      if (!menu) throw new Error('Menu not found');
      return {
        ...menu,
        items: [...menu.items, newItem]
      };
    }),
    // switch to PUT request
    switchMap((updatedMenu: { id: any; }) =>
      this.http.put<Menu>(`${this.apiUrl}/${updatedMenu.id}`, updatedMenu)
    )
  );
}

getAllData():Observable<any>{
    return this.http.get(this.apiUrl);
  }


  insertData(menurec : MenuItem):Observable<any>{
    return this.http.post(this.apiUrl,menurec);
  }

  //Updating record
  updateRecord(menurec : MenuItem):Observable<any>{
    let strUpdateURL = this.apiUrl + "/" +menurec.id;
    return this.http.put(strUpdateURL,menurec);

  }

  //Delete record
  deleteRecord(id : number):Observable<any>{
    let deleteRecordURL =this.apiUrl + "/" +id;
    alert('deleted record'+id);
    return this.http.delete(deleteRecordURL);
  }

}









