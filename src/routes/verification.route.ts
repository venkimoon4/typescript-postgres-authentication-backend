import express from "express";
import { sendOTPForMail } from "../controllers/otp.controller";

const router = express.Router();

router.post("/v1/mail/send-otp", sendOTPForMail);

export default router;
