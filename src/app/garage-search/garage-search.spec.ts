import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GarageSearch } from './garage-search';

describe('GarageSearch', () => {
  let component: GarageSearch;
  let fixture: ComponentFixture<GarageSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GarageSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GarageSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
