import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateFamillefournisseurComponent } from './update-famillefournisseur.component';

describe('UpdateFamillefournisseurComponent', () => {
  let component: UpdateFamillefournisseurComponent;
  let fixture: ComponentFixture<UpdateFamillefournisseurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateFamillefournisseurComponent]
    });
    fixture = TestBed.createComponent(UpdateFamillefournisseurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
