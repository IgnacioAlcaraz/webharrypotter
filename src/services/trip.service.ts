import { prisma } from "../database/prisma";
import { Prisma } from "@prisma/client";

// 1. Obtener todos los viajes activos (Para el catálogo)
export const getAllTrips = async () => {
  return await prisma.trip.findMany({
    where: { isActive: true },
    include: {
      editions: {
        where: { status: "OPEN" },
        orderBy: { startDate: "asc" },
      },
    },
  });
};

// 2. Obtener un viaje por su URL/Slug (Para el detalle)
export const getTripBySlug = async (slug: string) => {
  return await prisma.trip.findUnique({
    where: { slug },
    include: {
      editions: {
        where: { status: "OPEN" },
        orderBy: { startDate: "asc" },
      },
    },
  });
};

// 3. Crear un nuevo viaje (Solo Admin)
// Usamos el tipo 'TripCreateInput' de Prisma para asegurar que los datos sean correctos
export const createTrip = async (data: Prisma.TripCreateInput) => {
  return await prisma.trip.create({
    data,
  });
};
