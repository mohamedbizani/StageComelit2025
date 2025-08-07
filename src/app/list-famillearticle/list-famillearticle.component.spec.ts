import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListFamillearticleComponent } from './list-famillearticle.component';

describe('ListFamillearticleComponent', () => {
  let component: ListFamillearticleComponent;
  let fixture: ComponentFixture<ListFamillearticleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListFamillearticleComponent]
    });
    fixture = TestBed.createComponent(ListFamillearticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
