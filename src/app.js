import express from "express";
import dotenv from "dotenv";
// Importamos el enrutador de sesiones (agrega la extensión .js)
import sesionesRouter from "./routes/sesiones.js";

dotenv.config();

const app = express();

// ── MIDDLEWARES GLOBALES ─────────────────────────────
app.use(express.json());

// Logger
app.use((req, res, next) => {
  const timestamp = new Date().toISOString().substring(11, 19);
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// ── RUTAS DE LA API ──────────────────────────────────
// Enlazamos las rutas de sesiones bajo el prefijo /api/sesiones
app.use('/api/sesiones', sesionesRouter);
// La ruta /auth se agregará en el Paso 9 (JWT)

// ── RUTA PRINCIPAL ────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    mensaje: "StudySync API funcionando",
    version: "1.0.0",
    endpoints: ["/api/sesiones", "/auth/register", "/auth/login", "/api-docs"]
  });
});

// ── MANEJO DE ERRORES ─────────────────────────────────
app.use((err, req, res, next) => {
  console.error("[ERROR]", err.message);

  res.status(err.status || 500).json({
    error: err.message || "Error interno del servidor",
    timestamp: new Date().toISOString(),
    ruta: req.path
  });
});

export default app;