import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDELENCOURSTOTALDESCREDITSAUXDIRIGEANTSPERSONNELSETAUTRESPERSONNESLIEES } from './etat-de-lencours-total-des-credits-aux-dirigeants-personnels-et-autres-personnes-liees';

describe('ETATDELENCOURSTOTALDESCREDITSAUXDIRIGEANTSPERSONNELSETAUTRESPERSONNESLIEES', () => {
  let component: ETATDELENCOURSTOTALDESCREDITSAUXDIRIGEANTSPERSONNELSETAUTRESPERSONNESLIEES;
  let fixture: ComponentFixture<ETATDELENCOURSTOTALDESCREDITSAUXDIRIGEANTSPERSONNELSETAUTRESPERSONNESLIEES>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDELENCOURSTOTALDESCREDITSAUXDIRIGEANTSPERSONNELSETAUTRESPERSONNESLIEES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDELENCOURSTOTALDESCREDITSAUXDIRIGEANTSPERSONNELSETAUTRESPERSONNESLIEES);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
