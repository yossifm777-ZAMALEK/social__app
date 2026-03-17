import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedSecComponent } from './feed-sec.component';

describe('FeedSecComponent', () => {
  let component: FeedSecComponent;
  let fixture: ComponentFixture<FeedSecComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedSecComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeedSecComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
