import { UsuarioFactory } from "./core/UsuarioFactory.js";
import { Inventario } from "./modules/Inventario.js";
import { Calidad } from "./modules/Calidad.js";
import { Mantenimiento } from "./modules/Mantenimiento.js";
import { Notificador } from "./core/Notificador.js";

// ==== CREACIÓN DE USUARIOS ====
const supervisor = UsuarioFactory.crearUsuario("Supervisor", "Esteban");
const inspector = UsuarioFactory.crearUsuario("Inspector", "Federico");
const tecnico = UsuarioFactory.crearUsuario("Tecnico", "Carlos");

// ==== Registrados (PATRÓN OBSERVER) ====
Notificador.registrar("Supervisor", supervisor);
Notificador.registrar("Inspector", inspector);
Notificador.registrar("Tecnico", tecnico);

// ==== MÓDULOS DEL SISTEMA ====
const inventario = new Inventario();
const calidad = new Calidad();
const mantenimiento = new Mantenimiento();

// ==== SIMULACIÓN PRINCIPAL ====
console.log("\n=== 🚀 INICIO DE SIMULACIÓN PEGAUCHO ===\n");

//  Estado inicial del inventario
inventario.mostrarInventario();

//  Producción de un lote
inventario.consumirMateriaPrima("Resina", 30);
inventario.producirProducto("AdhesivoPegaucho", 20);
inventario.mostrarInventario();

//  Creación y notificación de lote listo para inspección
const lote = calidad.crearLote("L001", "AdhesivoPegaucho", 20);

//  Proceso de inspección
calidad.revisarLote(lote.id, lote.producto);


//  Simulación de mantenimiento
console.log("\n🔧 Simulando desgaste de máquina...");
mantenimiento.maquinas[0].horasUso = 100; // forzamos 100% de uso
mantenimiento.verificarMantenimiento();

//  Mostrar estado final
setTimeout(() => {
  inventario.mostrarInventario();
  console.log("Estado final de máquinas:", mantenimiento.maquinas);
  console.log("\n=== 🏁 FIN DE SIMULACIÓN ===\n");
}, 3000);


