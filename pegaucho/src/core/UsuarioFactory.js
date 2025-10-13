import { Supervisor } from "./Usuario/Supervisor.js";
import { Inspector } from "./Usuario/Inspector.js";
import { Tecnico } from "./Usuario/Tecnico.js";
import { Administrador } from "./Usuario/Administrador.js";

export class UsuarioFactory {
  static crearUsuario(tipo, nombre) {
    switch (tipo) {
      case "Supervisor": return new Supervisor(nombre);
      case "Inspector": return new Inspector(nombre);
      case "Tecnico": return new Tecnico(nombre);
      case "Administrador": return new Administrador(nombre);
      default: throw new Error("Tipo de usuario no válido");
    }
  }
}
