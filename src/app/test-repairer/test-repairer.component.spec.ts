import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestRepairerComponent } from './test-repairer.component';

describe('TestRepairerComponent', () => {
  let component: TestRepairerComponent;
  let fixture: ComponentFixture<TestRepairerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestRepairerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TestRepairerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
