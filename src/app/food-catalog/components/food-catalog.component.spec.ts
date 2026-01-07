import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoodCatalogComponent } from './food-catalog.component';

describe('FoodCatalogComponent', () => {
  let component: FoodCatalogComponent;
  let fixture: ComponentFixture<FoodCatalogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FoodCatalogComponent]
    });
    fixture = TestBed.createComponent(FoodCatalogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
