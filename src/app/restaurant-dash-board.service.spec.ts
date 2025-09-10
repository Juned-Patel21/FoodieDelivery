import { TestBed } from '@angular/core/testing';

import { RestaurantDashBoardService } from './restaurant-dash-board.service';

describe('RestaurantDashBoardService', () => {
  let service: RestaurantDashBoardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RestaurantDashBoardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
