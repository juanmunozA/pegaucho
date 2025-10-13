export class Notificador {
  static suscriptores = {};

  static suscribir(rol, usuario) {
    if (!this.suscriptores[rol]) {
      this.suscriptores[rol] = [];
    }
    this.suscriptores[rol].push(usuario);
  }

  static enviar(rol, mensaje) {
    if (this.suscriptores[rol]) {
      this.suscriptores[rol].forEach(u => u.notificar(mensaje));
    } else {
      console.log(` No hay suscriptores para el rol ${rol}. Mensaje: ${mensaje}`);
    }
  }
}
