import { NextFunction, Request, Response } from "express";
import * as candidateService from "../services/candidate.service";
import { listCandidatesSchema } from "../schemas/candidate.schema";

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const candidate = await candidateService.create(req.body);
        res.status(201).json({ status: "success", data: candidate });
    } catch (error) {
        next(error);
    }
}

export const findAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { items, meta } = await candidateService.findAll(listCandidatesSchema.parse(req.query));
        res.json({ status: "success", data: items, meta });
    } catch (error) {
        next(error);
    }
}

export const findById = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
    try {
        const candidate = await candidateService.findById(req.params.id);
        res.json({ status: "success", data: candidate });
    } catch (error) {
        next(error);
    }
}

export const remove = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
    try {
        await candidateService.remove(req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}
