import express from "express";
import { refreshAccessToken } from "../controllers/token.controller";

const router = express.Router();

router.post("/v1/refresh/token", refreshAccessToken);

export default router;
