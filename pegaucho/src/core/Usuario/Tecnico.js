import { Usuario } from "./Usuario.js";

export class Tecnico extends Usuario {
  constructor(nombre, email) {
    super(nombre, email, "Técnico de Mantenimiento");
  }

  realizarMantenimiento(maquina) {
    console.log(`Realizando mantenimiento en ${maquina.nombre}...`);
    maquina.horasUso = 0;
    maquina.estado = "Operativa";
    console.log(` ${maquina.nombre} lista para producción.`);
  }
}
