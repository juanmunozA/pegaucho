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

      if (porcentaje >= 80 && porcentaje < 90) {
        Notificador.enviar("Supervisor", ` ${m.nombre} está está al ${porcentaje}% de su vida útil.`);
      } 
      else if (porcentaje >= 90 && porcentaje < 100) {
        Notificador.enviar("Supervisor", ` ${m.nombre} está está al ${porcentaje}% de su vida útil. Programar revisión preventiva.`);
      } 
      else if (porcentaje >= 100) {
        m.estado = "Bloqueada";
        // Notificar tanto al Supervisor como al Técnico
        Notificador.enviar("Supervisor", ` ${m.nombre} alcanzo el ${porcentaje}% de uso y requiere mantenimiento inmediato. Máquina bloqueada.`);
        Notificador.enviar("Tecnico", ` ${m.nombre}  necesita intervención inmediata de mantenimiento.`);
        this.realizarMantenimiento(m);
      }
    });
  }

  realizarMantenimiento(maquina) {
    console.log(`\nRealizando mantenimiento en ${maquina.nombre}...`);
    setTimeout(() => {
      maquina.estado = "Operativa";
      maquina.horasUso = 0;
      console.log(` ${maquina.nombre} lista para producción.\n`);
      Notificador.enviar("Supervisor", `${maquina.nombre} ha sido reparada y está nuevamente operativa.`);
      Notificador.enviar("Tecnico", `${maquina.nombre} ha sido puesta en funcionamiento exitosamente.`);
    }, 2000); // Simula tiempo de mantenimiento
  }
}
