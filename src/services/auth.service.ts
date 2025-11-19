import { prisma } from "../database/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { registerSchema, loginSchema } from "../utils/validation";

const SECRET = process.env.JWT_SECRET || "secret";

// --- REGISTER ---
export const registerUser = async (data: z.infer<typeof registerSchema>) => {
  // 1. Verificar si ya existe
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    throw new Error("El usuario ya existe");
  }

  // 2. Hashear contraseña
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // 3. Crear usuario
  const newUser = await prisma.user.create({
    data: {
      email: data.email,
      passwordHash: hashedPassword,
      fullName: data.fullName,
      role: "TRAVELER", // Por defecto todos son viajeros
    },
  });

  // 4. Generar Token
  const token = jwt.sign({ id: newUser.id, role: newUser.role }, SECRET, {
    expiresIn: "7d", // El login dura 7 días
  });

  // 5. Retornar sin el passwordHash
  const { passwordHash, ...userWithoutPass } = newUser;
  return { user: userWithoutPass, token };
};

// --- LOGIN ---
export const loginUser = async (data: z.infer<typeof loginSchema>) => {
  // 1. Buscar usuario
  const user = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (!user) {
    throw new Error("Credenciales inválidas");
  }

  // 2. Comparar contraseñas
  const isMatch = await bcrypt.compare(data.password, user.passwordHash);

  if (!isMatch) {
    throw new Error("Credenciales inválidas");
  }

  // 3. Generar Token
  const token = jwt.sign({ id: user.id, role: user.role }, SECRET, {
    expiresIn: "7d",
  });

  const { passwordHash, ...userWithoutPass } = user;
  return { user: userWithoutPass, token };
};
