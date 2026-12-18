import { Router } from "express";
import authRoutes from "./auth.routes";
import votersRoutes from "./voters.routes";
import candidatesRoutes from "./candidates.routes";
import votesRoutes from "./votes.routes";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.get("/health", (_req, res) => {
    res.json({ status: "OK" });
});

router.use("/auth", authRoutes);

router.use(authenticate);
router.use("/voters", votersRoutes);
router.use("/candidates", candidatesRoutes);
router.use("/votes", votesRoutes);

export default router;
