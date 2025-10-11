import { UsuarioFactory } from "./core/UsuarioFactory.js";
import { Inventario } from "./modules/Inventario.js";
import { Calidad } from "./modules/Calidad.js";
import { Mantenimiento } from "./modules/Mantenimiento.js";

// Instancias base
const factory = new UsuarioFactory();
const admin = factory.crearUsuario("Juan José", "juan@pegaucho.com", "Administrador");
const supervisor = admin.crearUsuario(factory, "Esteban", "esteban@pegaucho.com", "Supervisor");
const inspector = admin.crearUsuario(factory, "Federico", "federico@pegaucho.com", "Inspector");
const tecnico = admin.crearUsuario(factory, "Carlos", "carlos@pegaucho.com", "Tecnico");

// Módulos
const inventario = new Inventario();
const calidad = new Calidad();
const mantenimiento = new Mantenimiento();

// Simulación de flujo
console.log("\n=== 🚀 INICIO DE SIMULACIÓN PEGAUCHO ===\n");

// HU-002: Control de inventario
supervisor.verInventario(inventario);
inventario.consumirMateriaPrima("Resina", 30);
inventario.producirProducto("AdhesivoPegaucho", 20);
inventario.mostrarInventario();

// HU-005: Rastreo de calidad
const lote1 = calidad.crearLote("L001", "AdhesivoPegaucho", 20);
inspector.revisarLote(lote1);

// HU-006: Gestión de mantenimiento
mantenimiento.verificarMantenimiento();
tecnico.realizarMantenimiento(mantenimiento.maquinas[0]);

console.log("\n===  FIN DE SIMULACIÓN ===");
