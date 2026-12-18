import { Router } from "express";
import * as candidatesController from "../controllers/candidates.controller";
import { validate } from "../middlewares/validate";
import { createCandidateSchema } from "../schemas/candidate.schema";

const router = Router();

router.post("/", validate({ body: createCandidateSchema }), candidatesController.create)
router.get("/", candidatesController.findAll)
router.get("/:id", candidatesController.findById)
router.delete("/:id", candidatesController.remove)

export default router;
