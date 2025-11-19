let ioInstance = null;

function init(io) {
  ioInstance = io;
}

async function notifyToRole(role, event, payload) {
  if (!ioInstance) return;
  ioInstance.to(role).emit(event, payload);
}

async function notifyToUser(userId, event, payload) {
  if (!ioInstance) return;
  ioInstance.to(userId).emit(event, payload);
}

module.exports = { init, notifyToRole, notifyToUser };
