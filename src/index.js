const express = require("express");
const http = require("http");
const cors = require("cors");
require("dotenv").config();
const { sequelize } = require("./models");
const { init } = require("./services/notification.service");

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/auth", require("./controllers/auth.controller"));
app.use("/api/inventory", require("./controllers/inventory.controller"));
app.use("/api/production", require("./controllers/production.controller"));
app.use("/api/quality", require("./controllers/quality.controller"));
app.use("/api/maintenance", require("./controllers/maintenance.controller"));
app.use("/api/machines", require("./controllers/machine.controller")); // Nueva ruta añadida

const server = http.createServer(app);
const io = require("socket.io")(server, {
  cors: { origin: "*" }
});

// Inicializar servicio de notificaciones con IO
init(io);

// Manejo de conexiones: un cliente puede unirse a una sala con su role o userId
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);
  // cliente envía su role o id para unirse a esa sala
  socket.on("join", ({ role, userId }) => {
    if (role) socket.join(role);
    if (userId) socket.join(userId);
  });
  socket.on("disconnect", () => { console.log("Socket disconnected:", socket.id); });
});

// Sincronizar DB y arrancar
const PORT = process.env.PORT || 4000;
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: false });
    server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  } catch (err) {
    console.error("DB error:", err);
    process.exit(1);
  }
})();
