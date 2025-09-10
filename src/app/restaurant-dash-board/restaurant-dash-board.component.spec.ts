import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RMenuComponent } from './restaurant-dash-board.component';

describe('ReataurantDashBoardComponent', () => {
  let component: RMenuComponent;
  let fixture: ComponentFixture<RMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RMenuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
