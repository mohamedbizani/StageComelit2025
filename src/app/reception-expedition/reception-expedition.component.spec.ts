import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceptionExpeditionComponent } from './reception-expedition.component';

describe('ReceptionExpeditionComponent', () => {
  let component: ReceptionExpeditionComponent;
  let fixture: ComponentFixture<ReceptionExpeditionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReceptionExpeditionComponent]
    });
    fixture = TestBed.createComponent(ReceptionExpeditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
