import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RatingsTabComponent } from './ratings-tab.component';

describe('RatingsTabComponent', () => {
  let component: RatingsTabComponent;
  let fixture: ComponentFixture<RatingsTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RatingsTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RatingsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
