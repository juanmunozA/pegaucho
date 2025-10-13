export class Notificador {
  static registrados = {};

  static registrar(rol, usuario) {
    if (!this.registrados[rol]) {
      this.registrados[rol] = [];
    }
    this.registrados[rol].push(usuario);
  }

  static enviar(rol, mensaje) {
    if (this.registrados[rol]) {
      this.registrados[rol].forEach(u => u.notificar(mensaje));
    } else {
      console.log(` No hay suscriptores para el rol ${rol}. Mensaje: ${mensaje}`);
    }
  }
}

