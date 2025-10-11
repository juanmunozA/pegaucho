import { Usuario } from "./Usuario.js";

export class Administrador extends Usuario {
  constructor(nombre, email) {
    super(nombre, email, "Administrador");
  }

  crearUsuario(factory, nombre, email, tipo) {
    const nuevoUsuario = factory.crearUsuario(nombre, email, tipo);
    console.log(` Usuario creado: ${tipo} - ${nombre}`);
    return nuevoUsuario;
  }
}
