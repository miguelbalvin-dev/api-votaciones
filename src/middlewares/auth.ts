import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/app-error";

export const authenticate = (req: Request, _res: Response, next: NextFunction): void => {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) {
        throw new AppError(401, "Token requerido");
    }

    try {
        jwt.verify(token, env.JWT_SECRET);
    } catch {
        throw new AppError(401, "Token inválido o expirado");
    }
    next();
};
