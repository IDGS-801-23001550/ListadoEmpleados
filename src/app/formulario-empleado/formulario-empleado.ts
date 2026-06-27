import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IEmpleado } from '../Interfaces/empleados';

@Component({
  selector: 'app-formulario-empleado',
  imports: [FormsModule],
  templateUrl: './formulario-empleado.html',
  styleUrl: './formulario-empleado.css',
})

export class FormularioEmpleado {
  @Output() onNuevoEmpleado = new EventEmitter<IEmpleado>();

  nuevo: IEmpleado = this.limpiarFormulario();

  agregar() {
    if (!this.nuevo.nombre.trim() || !this.nuevo.correo.trim() || this.nuevo.numEmpleado <= 0) {
      alert('Por favor, complete los campos obligatorios con valores válidos.');
      return;
    }

    this.onNuevoEmpleado.emit({ ...this.nuevo });

    this.nuevo = this.limpiarFormulario();
  }

  private limpiarFormulario(): IEmpleado {
    return {
      numEmpleado: 0,
      nombre: '',
      correo: '',
      telefono: '',
      fechaNacimiento: '',
      sexo: 'Masculino'
    };
  }
}
