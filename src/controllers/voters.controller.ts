import { NextFunction, Request, Response } from "express";
import * as voterService from "../services/voter.service";
import { listVotersSchema } from "../schemas/voter.schema";

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const voter = await voterService.create(req.body);
        res.status(201).json({ status: "success", data: voter });
    } catch (error) {
        next(error);
    }
}

export const findAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { items, meta } = await voterService.findAll(listVotersSchema.parse(req.query));
        res.json({ status: "success", data: items, meta });
    } catch (error) {
        next(error);
    }
}

export const findById = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
    try {
        const voter = await voterService.findById(req.params.id);
        res.json({ status: "success", data: voter });
    } catch (error) {
        next(error);
    }
}

export const remove = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
    try {
        await voterService.remove(req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}
