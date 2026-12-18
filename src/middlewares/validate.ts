import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";

export const validate = (schemas: { body: ZodType }) => (req: Request, _res: Response, next: NextFunction): void => {
    req.body = schemas.body.parse(req.body ?? {});
    next();
};
