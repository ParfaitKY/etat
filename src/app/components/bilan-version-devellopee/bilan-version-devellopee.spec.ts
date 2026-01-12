import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BilanVersionDevellopee } from './bilan-version-devellopee';

describe('BilanVersionDevellopee', () => {
  let component: BilanVersionDevellopee;
  let fixture: ComponentFixture<BilanVersionDevellopee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BilanVersionDevellopee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BilanVersionDevellopee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
