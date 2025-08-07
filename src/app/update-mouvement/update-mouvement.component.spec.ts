import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateMouvementComponent } from './update-mouvement.component';

describe('UpdateMouvementComponent', () => {
  let component: UpdateMouvementComponent;
  let fixture: ComponentFixture<UpdateMouvementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateMouvementComponent]
    });
    fixture = TestBed.createComponent(UpdateMouvementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
