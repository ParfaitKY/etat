import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatDesEngagementsParSignature } from './etat-des-engagements-par-signature';

describe('EtatDesEngagementsParSignature', () => {
  let component: EtatDesEngagementsParSignature;
  let fixture: ComponentFixture<EtatDesEngagementsParSignature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtatDesEngagementsParSignature]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtatDesEngagementsParSignature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
