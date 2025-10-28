import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeepsPage } from './beeps.page';

describe('BeepsPage', () => {
  let component: BeepsPage;
  let fixture: ComponentFixture<BeepsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BeepsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
