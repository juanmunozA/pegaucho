import { Supervisor } from "./Usuario/Supervisor.js";
import { Inspector } from "./Usuario/Inspector.js";
import { Tecnico } from "./Usuario/Tecnico.js";
import { Administrador } from "./Usuario/Administrador.js";

export class UsuarioFactory {
  crearUsuario(nombre, email, tipo) {
    switch (tipo) {
      case "Supervisor": return new Supervisor(nombre, email);
      case "Inspector": return new Inspector(nombre, email);
      case "Tecnico": return new Tecnico(nombre, email);
      case "Administrador": return new Administrador(nombre, email);
      default: throw new Error("Tipo de usuario no válido");
    }
  }
}
