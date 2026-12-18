import { NextFunction, Request, Response } from "express";
import { QueryFailedError } from "typeorm";
import { ZodError } from "zod";
import { AppError } from "../utils/app-error";

export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({ status: "error", message: err.message });
        return;
    }

    if (err instanceof ZodError) {
        res.status(400).json({ status: "error", message: "Datos inválidos", errors: err.issues });
        return;
    }

    if (err instanceof QueryFailedError) {
        const code = err.driverError?.code;
        if (code === "23505") {
            res.status(409).json({ status: "error", message: "El registro ya existe" });
            return;
        }
        if (code === "22P02") {
            res.status(404).json({ status: "error", message: "Recurso no encontrado" });
            return;
        }
    }

    console.error(err);
    res.status(500).json({ status: "error", message: "Error interno del servidor" });
};
