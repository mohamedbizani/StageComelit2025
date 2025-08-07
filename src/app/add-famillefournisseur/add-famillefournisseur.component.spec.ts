import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFamillefournisseurComponent } from './add-famillefournisseur.component';

describe('AddFamillefournisseurComponent', () => {
  let component: AddFamillefournisseurComponent;
  let fixture: ComponentFixture<AddFamillefournisseurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddFamillefournisseurComponent]
    });
    fixture = TestBed.createComponent(AddFamillefournisseurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
