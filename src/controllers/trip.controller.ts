import { Request, Response } from "express";
import * as tripService from "../services/trip.service";

// GET /api/trips
export const getTrips = async (req: Request, res: Response) => {
  try {
    const trips = await tripService.getAllTrips();
    res.status(200).json(trips);
  } catch (error) {
    console.error("Error getting trips:", error);
    res.status(500).json({ message: "Error interno al obtener viajes" });
  }
};

// GET /api/trips/:slug
export const getTripDetails = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const trip = await tripService.getTripBySlug(slug);

    if (!trip) {
      return res.status(404).json({ message: "Viaje no encontrado" });
    }

    res.status(200).json(trip);
  } catch (error) {
    console.error("Error getting trip details:", error);
    res.status(500).json({ message: "Error al buscar el viaje" });
  }
};

// POST /api/trips (ADMIN ONLY)
export const createTrip = async (req: Request, res: Response) => {
  try {
    // Aquí recibimos los datos del body (titulo, precio, etc.)
    // TODO: Idealmente validaríamos con Zod aquí antes de llamar al servicio
    const newTrip = await tripService.createTrip(req.body);

    res.status(201).json({
      message: "Viaje creado exitosamente",
      data: newTrip,
    });
  } catch (error: any) {
    // Manejo básico de errores (ej: slug duplicado)
    if (error.code === "P2002") {
      return res
        .status(409)
        .json({ message: "Ya existe un viaje con ese slug (URL)." });
    }
    console.error("Error creating trip:", error);
    res.status(500).json({ message: "Error al crear el viaje" });
  }
};
