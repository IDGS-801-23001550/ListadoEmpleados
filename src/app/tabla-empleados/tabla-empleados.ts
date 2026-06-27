import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IEmpleado } from '../Interfaces/empleados';

@Component({
  selector: 'app-tabla-empleados',
  imports: [],
  templateUrl: './tabla-empleados.html',
  styleUrl: './tabla-empleados.css',
})
export class TablaEmpleados {
  @Input() empleados: IEmpleado[] = [];
  @Output() onEliminarEmpleado = new EventEmitter<number>();
  @Output() onSeleccionarEditar = new EventEmitter<IEmpleado>();

  eliminar(numEmpleado: number) {
    this.onEliminarEmpleado.emit(numEmpleado);
  }

  editar(empleado: IEmpleado) {
    this.onSeleccionarEditar.emit({ ...empleado });
  }

}
