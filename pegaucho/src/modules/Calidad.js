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
}
