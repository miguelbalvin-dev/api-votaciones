import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import { validate } from "../middlewares/validate";
import { loginSchema } from "../schemas/auth.schema";

const router = Router();

router.post("/login", validate({ body: loginSchema }), authController.login)

export default router;
