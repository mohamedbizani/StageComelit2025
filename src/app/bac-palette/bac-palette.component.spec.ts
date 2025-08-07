import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BacPaletteComponent } from './bac-palette.component';

describe('BacPaletteComponent', () => {
  let component: BacPaletteComponent;
  let fixture: ComponentFixture<BacPaletteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BacPaletteComponent]
    });
    fixture = TestBed.createComponent(BacPaletteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
