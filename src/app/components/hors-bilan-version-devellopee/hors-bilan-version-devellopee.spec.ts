import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HorsBilanVersionDevellopee } from './hors-bilan-version-devellopee';

describe('HorsBilanVersionDevellopee', () => {
  let component: HorsBilanVersionDevellopee;
  let fixture: ComponentFixture<HorsBilanVersionDevellopee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HorsBilanVersionDevellopee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HorsBilanVersionDevellopee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
