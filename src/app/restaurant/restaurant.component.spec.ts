import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReataurantComponent } from './restaurant.component';

describe('ReataurantComponent', () => {
  let component: ReataurantComponent;
  let fixture: ComponentFixture<ReataurantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReataurantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReataurantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
