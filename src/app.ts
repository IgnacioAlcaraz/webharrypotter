import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./routes/auth.routes";
import tripRoutes from "./routes/trip.routes";

// Inicializar la app
const app: Application = express();

// Middlewares Globales
app.use(helmet()); // Seguridad Headers
app.use(cors()); // Permitir peticiones externas
app.use(express.json()); // Leer JSON en el body

// Ruta de prueba (Health Check)
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Backend Mágico funcionando correctamente ⚡",
  });
});

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);

export default app;
