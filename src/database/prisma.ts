import { PrismaClient } from "@prisma/client";

// Evita crear múltiples conexiones en desarrollo (Hot Reloading)
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // Opcional: Muestra las consultas SQL en la consola
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
