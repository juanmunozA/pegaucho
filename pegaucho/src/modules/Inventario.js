export class Inventario {
  constructor() {
    this.materiasPrimas = { Resina: 100, Disolvente: 50 };
    this.productosTerminados = { AdhesivoPegaucho: 0 };
  }

  consumirMateriaPrima(material, cantidad) {
    if (this.materiasPrimas[material] >= cantidad) {
      this.materiasPrimas[material] -= cantidad;
      console.log(` Se usaron ${cantidad} unidades de ${material}`);
    } else {
      console.log(` No hay suficiente ${material}`);
    }
  }

  producirProducto(nombre, cantidad) {
    this.productosTerminados[nombre] += cantidad;
    console.log(` Se produjeron ${cantidad} unidades de ${nombre}`);
  }

  mostrarInventario() {
    console.log(" Inventario actual:", this);
  }
}
