import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RidesTabComponent } from './rides-tab.component';

describe('RidesTabComponent', () => {
  let component: RidesTabComponent;
  let fixture: ComponentFixture<RidesTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RidesTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RidesTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
