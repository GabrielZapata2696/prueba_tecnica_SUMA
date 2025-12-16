import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'filtros',
  imports: [],
  templateUrl: './filtros.component.html',
  styleUrl: './filtros.component.css',
})
export class FiltrosComponent {


  filtroSeleccionado = output<string>();

  categorias = input<string[]>()

  seleccionar(filtro: string){
    this.filtroSeleccionado.emit(filtro)
  }

}
