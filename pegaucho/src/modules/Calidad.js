import { Notificador } from "../core/Notificador.js";

export class Calidad {
  constructor() {
    this.lotes = [];
  }

  crearLote(id, producto, cantidad) {
    const lote = { id, producto, cantidad, estado: "Listo para Inspección" };
    this.lotes.push(lote);
    Notificador.enviar("Inspector", `Lote ${id} listo para inspección`);
    return lote;
  }

  revisarLote(id, producto) {
    const lote = this.lotes.find(l => l.id === id && l.producto === producto);

    if (!lote) {
      console.log(` Lote ${id} no encontrado.`);
      return;
    }

    console.log(` Revisando lote ${id} (${producto})...`);

    // Simulación de revisión: 80% probabilidad de aprobación
    const aprobado = Math.random() > 0.2;

    if (aprobado) {
      lote.estado = "Aprobado";
      console.log(` Lote ${id} aprobado.`);
      Notificador.enviar("Supervisor", `Lote ${id} aprobado y listo para despacho.`);
    } else {
      lote.estado = "Rechazado";
      console.log(` Lote ${id} rechazado.`);
      Notificador.enviar("Supervisor", `Lote ${id} rechazado. Revisión requerida.`);
    }
  }
}
