import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFamillearticleComponent } from './add-famillearticle.component';

describe('AddFamillearticleComponent', () => {
  let component: AddFamillearticleComponent;
  let fixture: ComponentFixture<AddFamillearticleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddFamillearticleComponent]
    });
    fixture = TestBed.createComponent(AddFamillearticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
