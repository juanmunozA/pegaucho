export class Usuario {
  constructor(nombre, email, rol) {
    this.nombre = nombre;
    this.email = email;
    this.rol = rol;
  }

  mostrarInfo() {
    console.log(` ${this.rol}: ${this.nombre} (${this.email})`);
  }
}
