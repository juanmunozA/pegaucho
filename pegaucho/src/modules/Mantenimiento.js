import { Notificador } from "../core/Notificador.js";

export class Mantenimiento {
  constructor() {
    this.maquinas = [
      { nombre: "Mezcladora 01", horasUso: 70, horasMax: 100, estado: "Operativa" }
    ];
  }

  verificarMantenimiento() {
    this.maquinas.forEach((m) => {
      const porcentaje = (m.horasUso / m.horasMax) * 100;
      if (porcentaje >= 80 && porcentaje < 90)
        Notificador.enviar("Supervisor", ` ${m.nombre} alcanzó el 80% de su vida útil`);
      else if (porcentaje >= 90 && porcentaje < 100)
        Notificador.enviar("Supervisor", ` ${m.nombre} está al 90%`);
      else if (porcentaje >= 100) {
        Notificador.enviar("Gerencia", ` ${m.nombre} requiere mantenimiento inmediato`);
        m.estado = "Bloqueada";
      }
    });
  }
}
