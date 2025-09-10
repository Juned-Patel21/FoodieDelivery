import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import {  RMenuService } from '../restaurant-dash-board.service';
//import Menu from './rmenu';
import {MenuItem} from './restaurantdb';


@Component({
  selector: 'app-rmenu',
  templateUrl: './restaurant-dash-board.component.html',
  standalone:false,
  styleUrls: ['./restaurant-dash-board.component.css'],
 // imports: [FormsModule]
})
export class RMenuComponent implements OnInit {
  itemForm!: FormGroup;
  restaurantId = 2;
 MenuItems: MenuItem[] = [];
  constructor(private fb: FormBuilder,private rest:RMenuService) {}

  ngOnInit(): void {
    this.addOrEditForm = this.fb.group({
      id : ['' , Validators.required],
      name: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(1)]],
      // image: ['', [Validators.required, Validators.pattern('https?://.+')]]
    });

   
    // this.rest.getMenuByRestaurantId(this.restaurantId).subscribe(items => {
    //   this.MenuItems = items;
    //   });
     
  }

  submit(): void {
    if (this.itemForm.valid) {
      const itemData = this.itemForm.value;
      console.log('Submitted Item:', itemData);
      // You can now send itemData to your JSON server via a service
      this.itemForm.reset();
    } else {
      this.itemForm.markAllAsTouched();
    }

  
  }


  bDisplayInsertRecordForm : boolean =false;
addOrEditForm! : FormGroup;
menuItems!: MenuItem[] ;
 

getDataFromService(){
  this.rest.getAllData().subscribe({
    next: (data) => {this.menuItems= data},
    error: (err) => alert(JSON.stringify(err)),
    complete:() => console.log('Getting the data from backend is complete..')
  })
}

displayAddForm(){
  this.addOrEditForm.reset({
    id:'',
    name:'',
    price:'',
    //image:'',
  });
  this.bDisplayInsertRecordForm= true;
}

AddDataInBackend(){
  let id=this.addOrEditForm.get(['id'])?.value;
  let name=this.addOrEditForm.get(['name'])?.value;
  let price=this.addOrEditForm.get(['price'])?.value;
 // let marks=this.addOrEditForm.get(['marks'])?.value;

  let menurec : MenuItem = new MenuItem(id,name,price);

  this.rest.insertData(menurec).subscribe({
    next:(data) => {alert('Insert operation successful..'),this.getDataFromService()},
    error:(err) => alert(JSON.stringify(err)),
    complete:() => console.log('Getting the data from backend is complete..')
  })

  this.bDisplayInsertRecordForm=false;
}
//edit data
bDisplayEditForm : boolean =false;
editRecord(menurec : MenuItem){
  this.bDisplayEditForm=true;

  //set field of reactive form with current data
  this.addOrEditForm.patchValue({
    id : menurec.id,
    name : menurec.name,
    price : menurec.price,
   // marks : menurec.marks,
  })
}

//with update data in form update record in backend
editDataInService(){
  //get data from edit form
  let id=this.addOrEditForm.get(['id'])?.value;
  let name=this.addOrEditForm.get(['name'])?.value;
  let price=this.addOrEditForm.get(['price'])?.value;
 // let marks=this.addOrEditForm.get(['marks'])?.value;

  //create obj with obtained data 
  let menurec : MenuItem = new MenuItem(id,name,price);

  //call rest service to update record
  this.rest.updateRecord(menurec).subscribe({
    next:(data) => {this.getDataFromService()},
    error:(err) => alert(JSON.stringify(err)),
    complete:() => console.log('Update operation is complete..')
  })

  this.bDisplayEditForm=false;
}


//Deleting the record 
deleteRecord(id: number){
  this.rest.deleteRecord(id).subscribe({
    next:(data) => {this.getDataFromService()},
    error:(err) => alert(JSON.stringify(err)),
    complete:() => console.log('Delete operation is complete..')
  })

}
}
