import { NextFunction, Request, Response } from "express";
import { handleAsync } from "./async-handler.middleware";
import { throwAPIError } from "../utils/responses";
import { responseMessages } from "../utils/constants";
import AuthenticationService from "../services/authentication.services";

export const authorizeAccess = handleAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    if (
      !req?.header ||
      !req?.headers?.authorization ||
      req?.headers?.authorization?.split(" ")[0] !== "Bearer"
    ) {
      throwAPIError(
        responseMessages.fieldIsRequired("Authorization in request headers"),
      );
    }

    const token = req?.headers?.authorization?.split(" ")[1] || "";

    if (!token) {
      throwAPIError(responseMessages.fieldIsEmpty("Token"));
    }

    req.auth = AuthenticationService.verifyAccessToken(token);

    next();
  },
);
