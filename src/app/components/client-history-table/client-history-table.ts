import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'client-history-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-history-table.html',
  styleUrl: './client-history-table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientHistoryTableComponent {
  clientCode = '00000003';
  clientName = 'TEST 1';
  rows = [
    { date: '28/02/2025', time: '10:06:06', operatorLines: ['MAÏGA NAFISSA', 'AMIR'], contact: '4346542345' },
    { date: '03/04/2025', time: '10:58:38', operatorLines: ['MAÏGA NAFISSA', 'AMIR'], contact: '2250707360367' },
  ];
}
