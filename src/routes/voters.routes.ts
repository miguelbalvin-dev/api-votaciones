import { Router } from "express";
import * as votersController from "../controllers/voters.controller";
import { validate } from "../middlewares/validate";
import { createVoterSchema } from "../schemas/voter.schema";

const router = Router();

router.post("/", validate({ body: createVoterSchema }), votersController.create)
router.get("/", votersController.findAll)
router.get("/:id", votersController.findById)
router.delete("/:id", votersController.remove)

export default router;
