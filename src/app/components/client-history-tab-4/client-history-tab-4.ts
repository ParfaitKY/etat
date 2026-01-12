import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'client-history-tab-4',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-history-tab-4.html',
  styleUrl: './client-history-tab-4.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientHistoryTab4Component {
  agence = 'TEST LAPEYRIE';
  titre = 'CRÉDIT À LA CONSOMMATION';

  dossiers = [
    {
      numero: '1000CRC00000057001',
      codeAdherent: '00000057',
      client: 'TEST MODULE CREDIT TA',
      typeActivite: 'TYPE CREDIT DE LAPEYRIE',
      dateEffet: '03/04/2025',
      montantCredit: 500000,
      encours: 500000,
      impayesMontant: 0,
      impayesPourcentage: 0,
      jrs: 0,
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
      j720_plus: 0,
    },
    {
      numero: '0001CRC00000024002',
      codeAdherent: '00000024',
      client: 'TEST AG',
      typeActivite: 'TYPE CREDIT DE LAPEYRIE',
      dateEffet: '03/04/2025',
      montantCredit: 1500000,
      encours: 1500000,
      impayesMontant: 0,
      impayesPourcentage: 0,
      jrs: 0,
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
      j720_plus: 0,
    },
  ];

  total = {
    montantCredit: '',
    encours: '',
    impayesMontant: 0,
    impayesPourcentage: 0,
    jrs: 0,
    j1_30: 0,
    j31_60: 0,
    j61_90: 0,
    j91_180: 0,
    j181_360: 0,
    j360_720: 0,
    j720_plus: 0,
  };
  stats = [
    {
      libelle: 'En retard',
      montantCredit: 142110000,
      encours: 23574021,
      impayesMontant: 0,
      pourcentage: 0,
    },
    {
      libelle: 'À jour',
      encours: 118130001,    
    },
    {
      libelle: 'Portefeuille total',
      j91_180: 20267355,
      j181_360: 3306666,
      j360_720: 0,
      j720_plus: 0,
    },
    {
      libelle: '% portefeuille à risque',
      
      encours: 16636,
    
      
    },
    {
      libelle: 'Nombre de bénéficiaires en retard',
      
      encours: 7,
      
     
      jrs: NaN,
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
    },
    {
      libelle: 'Impayés',
      
      encours: 0,
      
     
      
      j1_30: 0,
      j31_60: 20267355,
      j61_90: 3306666,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
    },
    {
      libelle: 'Plus de 30 jours',
      
     
     
    
      
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
    },
    {
      libelle: 'Plus de 60 jours',
      
      
    
      
      
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 2334,
      j181_360: 0,
      j360_720: 0,
    },
    {
      libelle: 'Plus de 90 jours',
      
      
      
      
     
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
    },
    {
      libelle: 'Plus de 180 jours',
      
      
      
      
      
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
    },
    {
      libelle: 'Plus de 360 jours',
      
      
      
      
     
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
    },
    {
      libelle: 'Plus de 720 jours',
      
      
      
      
      
      j1_30: 0,
      j31_60: 0,
      j61_90: 0,
      j91_180: 0,
      j181_360: 0,
      j360_720: 0,
    },
  ];
}
