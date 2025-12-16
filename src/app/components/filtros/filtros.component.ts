import { Component } from '@angular/core';

@Component({
  selector: 'filtros',
  imports: [],
  templateUrl: './filtros.component.html',
  styleUrl: './filtros.component.css',
})
export class FiltrosComponent {

  filtros = [
    { id: 1, titulo: 'Building Wealth Juntos' },
    { id: 2, titulo: 'Education and Job Market' },
    { id: 3, titulo: 'Investments' },
    { id: 4, titulo: 'Money Management' },
    { id: 5, titulo: 'Money Talks' },
    { id: 6, titulo: 'Money Talks' },
    { id: 7, titulo: 'Save Money' },
    { id: 8, titulo: 'Side-Chambitas' },
  ]
}
