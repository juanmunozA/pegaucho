import { Usuario } from "./Usuario.js";

export class Supervisor extends Usuario {
  constructor(nombre, email) {
    super(nombre, email, "Supervisor");
  }

  verInventario(inventario) {
    console.log(" Inventario actual:", inventario);
  }

  generarReporteCalidad(rechazos) {
    console.log("Reporte de rechazos:", rechazos);
  }
}
