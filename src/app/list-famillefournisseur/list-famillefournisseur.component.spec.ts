import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListFamillefournisseurComponent } from './list-famillefournisseur.component';

describe('ListFamillefournisseurComponent', () => {
  let component: ListFamillefournisseurComponent;
  let fixture: ComponentFixture<ListFamillefournisseurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListFamillefournisseurComponent]
    });
    fixture = TestBed.createComponent(ListFamillefournisseurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
