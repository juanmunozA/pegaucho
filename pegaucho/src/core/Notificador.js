export class Notificador {
  static enviar(destinatario, mensaje) {
    console.log(` Notificación para ${destinatario}: ${mensaje}`);
  }
}
