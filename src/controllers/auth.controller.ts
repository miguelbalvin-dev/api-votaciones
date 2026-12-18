import { NextFunction, Request, Response } from "express";
import * as authService from "../services/auth.service";

export const login = (req: Request, res: Response, next: NextFunction): void => {
    try {
        const session = authService.login(req.body);
        res.json({ status: "success", data: session });
    } catch (error) {
        next(error);
    }
}
