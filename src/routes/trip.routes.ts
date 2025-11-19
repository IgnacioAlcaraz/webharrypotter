import { Router } from "express";
import {
  getTrips,
  getTripDetails,
  createTrip,
} from "../controllers/trip.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/role.middleware";

const router = Router();

// --- RUTAS PÚBLICAS (Cualquiera puede ver) ---
router.get("/", getTrips); // Ver lista
router.get("/:slug", getTripDetails); // Ver detalle

// --- RUTAS PROTEGIDAS (Solo Admins) ---
// Primero verifica token (authenticate) -> Luego verifica rol (requireRole)
router.post("/", authenticate, requireRole("ADMIN"), createTrip);

export default router;
