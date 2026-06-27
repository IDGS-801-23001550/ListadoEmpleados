import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IEmpleado } from '../Interfaces/empleados';

@Component({
  selector: 'app-editar-empleado',
  imports: [FormsModule],
  templateUrl: './editar-empleado.html',
  styleUrl: './editar-empleado.css',
})

export class EditarEmpleado {
  @Input() empleadoEditar!: IEmpleado;

  @Output() onGuardarCambios = new EventEmitter<IEmpleado>();
  @Output() onCancelar = new EventEmitter<void>();

  guardar() {
    if (!this.empleadoEditar.nombre.trim() || !this.empleadoEditar.correo.trim()) {
      alert('El nombre y correo son obligatorios.');
      return;
    }
    this.onGuardarCambios.emit(this.empleadoEditar);
  }

  cancelar() {
    this.onCancelar.emit();
  }
}
