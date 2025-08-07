import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateFamillearticleComponent } from './update-famillearticle.component';

describe('UpdateFamillearticleComponent', () => {
  let component: UpdateFamillearticleComponent;
  let fixture: ComponentFixture<UpdateFamillearticleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateFamillearticleComponent]
    });
    fixture = TestBed.createComponent(UpdateFamillearticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
