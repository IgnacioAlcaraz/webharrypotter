import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secret";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // 1. Buscar el header "Authorization"
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No autorizado. Falta token." });
  }

  // 2. El formato debe ser "Bearer <token>"
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Formato de token inválido." });
  }

  try {
    // 3. Verificar firma del token
    const decoded = jwt.verify(token, SECRET) as { id: string; role: any };

    // 4. Pegar el usuario al request para usarlo después
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next(); // ¡Pasa al siguiente nivel!
  } catch (error) {
    return res.status(403).json({ message: "Token inválido o expirado." });
  }
};
