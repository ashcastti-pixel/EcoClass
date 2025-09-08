require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const connectDB = require("./db");

const app = express();

// ------------------- MIDDLEWARES -------------------
app.use(cors({ origin: "http://127.0.0.1:5500" }));
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));

// ------------------- RUTAS -------------------
const usuariosRoutes = require("./routes/usuarios");
app.use("/api/usuarios", usuariosRoutes);

// Ruta principal de prueba
app.get("/", (req, res) => res.json({ message: "Servidor funcionando 🚀" }));

// ------------------- MANEJO DE ERRORES -------------------
app.use((req, res) => res.status(404).json({ message: "Ruta no encontrada" }));

// ------------------- CONEXIÓN A BASE DE DATOS -------------------
connectDB();

// ------------------- INICIAR SERVIDOR -------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
