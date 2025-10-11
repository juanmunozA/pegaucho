import { Usuario } from "./Usuario.js";

export class Inspector extends Usuario {
  constructor(nombre, email) {
    super(nombre, email, "Inspector de Calidad");
  }

  revisarLote(lote) {
    console.log(` Revisando lote ${lote.id} (${lote.producto})`);
    if (lote.estado === "Listo para Inspección") {
      lote.estado = "Aprobado";
      console.log(` Lote ${lote.id} aprobado.`);
    } else {
      console.log(` Lote ${lote.id} no está listo.`);
    }
  }
}
