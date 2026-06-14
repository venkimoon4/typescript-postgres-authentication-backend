import express from "express";
import {
  fetchAccountDetails,
  loginAccount,
  registerAccount,
} from "../controllers/account.controller";
import { authorizeAccess } from "../middlewares/authentication.middleware";

const router = express.Router();

router.post("/v1/register-account", registerAccount);

router.post("/v1/login-account", loginAccount);

router.get("/v1/fetch-account-details", authorizeAccess, fetchAccountDetails);

export default router;
