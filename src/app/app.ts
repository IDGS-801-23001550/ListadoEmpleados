import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Encabezado } from "./encabezado/encabezado";
import { FormularioEmpleado } from "./formulario-empleado/formulario-empleado";
import { TablaEmpleados } from "./tabla-empleados/tabla-empleados";
import { EditarEmpleado } from './editar-empleado/editar-empleado';
import { IEmpleado } from './Interfaces/empleados';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Encabezado, FormularioEmpleado, TablaEmpleados, EditarEmpleado],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  empleadoSeleccionado: IEmpleado | null = null;

  empleados: IEmpleado[] = [
    { numEmpleado: 1, nombre: 'Brayan Contreras', correo: 'brayan@gmail.com', telefono: '477837465', fechaNacimiento: '2000-03-12', sexo: 'Masculino' },
    { numEmpleado: 2, nombre: 'Ximena Torres', correo: 'ximena@gmail.com', telefono: '477093615', fechaNacimiento: '2003-02-10', sexo: 'Femenino' },
    { numEmpleado: 3, nombre: 'Alejandra Medina', correo: 'alejandra@gmail.com', telefono: '478937482', fechaNacimiento: '2002-06-03', sexo: 'Femenino' },
    { numEmpleado: 4, nombre: 'Damian Rodriguez', correo: 'damian@gmail.com', telefono: '477029384', fechaNacimiento: '2006-04-07', sexo: 'Masculino' }
  ];

  registrarEmpleado(nuevoEmp: IEmpleado) {

    const existe = this.empleados.some(e => e.numEmpleado === nuevoEmp.numEmpleado);
    if (existe) {
      alert(`El número de empleado ${nuevoEmp.numEmpleado} ya existe.`);
      return;
    }
    this.empleados.push(nuevoEmp);
  }

  removerEmpleado(numEmpleado: number) {
    if (this.empleadoSeleccionado?.numEmpleado === numEmpleado) {
      this.empleadoSeleccionado = null;
    }
    this.empleados = this.empleados.filter(e => e.numEmpleado !== numEmpleado);
  }

  prepararEdicion(empleado: IEmpleado) {
    this.empleadoSeleccionado = empleado;
  }

  actualizarEmpleado(empleadoModificado: IEmpleado) {
    this.empleados = this.empleados.map(emp =>
      emp.numEmpleado === empleadoModificado.numEmpleado ? empleadoModificado : emp
    );
    this.empleadoSeleccionado = null;
  }

}
