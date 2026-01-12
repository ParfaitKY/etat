import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ETATDESBiensDonnesEnCreditBailEtOperationsAssimilees } from './etat-des-biens-donnes-en-credit-bail-et-operations-assimilees';

describe('ETATDESBiensDonnesEnCreditBailEtOperationsAssimilees', () => {
  let component: ETATDESBiensDonnesEnCreditBailEtOperationsAssimilees;
  let fixture: ComponentFixture<ETATDESBiensDonnesEnCreditBailEtOperationsAssimilees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ETATDESBiensDonnesEnCreditBailEtOperationsAssimilees]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ETATDESBiensDonnesEnCreditBailEtOperationsAssimilees);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
