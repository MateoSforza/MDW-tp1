import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authenticateJWT(req: Request, res: Response, next: NextFunction) {
    // Intentar obtener el token desde cookies primero, luego desde headers (para compatibilidad)
    let token = req.cookies?.accessToken;
    
    // Si no hay token en cookies, intentar desde Authorization header
    if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Token no proporcionado." });
    }

    try {
        const secret = process.env.JWT_SECRET || "secreto";
        const decoded = jwt.verify(token, secret);
        // Guardar info del usuario en req.user
        (req as any).user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Token inválido o expirado." });
    }
}