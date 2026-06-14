import express from "express";
import verificationRouter from "./verification.route";
import accountRouter from "./account.router";
import authenticationRouter from "./authentication.route";

const router = express.Router();

router.use("/verifications", verificationRouter);

router.use("/accounts", accountRouter);

router.use("/auth", authenticationRouter);

export default router;
