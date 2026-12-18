import { Router } from "express";
import * as votesController from "../controllers/votes.controller";
import { validate } from "../middlewares/validate";
import { createVoteSchema } from "../schemas/vote.schema";

const router = Router();

router.post("/", validate({ body: createVoteSchema }), votesController.create)
router.get("/", votesController.findAll)
router.get("/statistics", votesController.getStatistics)

export default router;
