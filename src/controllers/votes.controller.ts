import { NextFunction, Request, Response } from "express";
import * as voteService from "../services/vote.service";

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const vote = await voteService.create(req.body);
        res.status(201).json({ status: "success", data: vote });
    } catch (error) {
        next(error);
    }
}

export const findAll = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const votes = await voteService.findAll();
        res.json({ status: "success", data: votes });
    } catch (error) {
        next(error);
    }
}

export const getStatistics = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const statistics = await voteService.getStatistics();
        res.json({ status: "success", data: statistics });
    } catch (error) {
        next(error);
    }
}
