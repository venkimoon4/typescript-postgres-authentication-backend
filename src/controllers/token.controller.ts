import { Request, Response } from "express";
import { handleAsync } from "../middlewares/async-handler.middleware";
import { buildResponse, throwAPIError } from "../utils/responses";
import { responseMessages, statusCodes } from "../utils/constants";
import TokenServices from "../services/token.services";
import { Op } from "sequelize";
import AuthenticationService from "../services/authentication.services";
import AccountServices from "../services/account.service";

export const refreshAccessToken = handleAsync(
  async (req: Request, res: Response) => {
    const { token } = req.body;

    if (!token) {
      throwAPIError(responseMessages.fieldIsRequired("Token"));
    }

    const [tokenId, tokenHash] = token?.split(":");

    const findToken = await TokenServices.findOne({
      where: {
        tokenId,
        tokenHash,
        expiryAt: {
          [Op.gt]: new Date(),
        },
      },
    });

    if (!findToken) {
      throwAPIError("Token expired or invalid");
    }

    const findAccount = await AccountServices.findByPk(
      findToken?.accountId || "",
    );

    if (!findAccount) {
      throwAPIError("Account not found");
    }

    const accessToken = AuthenticationService.generateAccessToken(
      findAccount?.toJSON() || {},
    );

    return res.status(statusCodes.OK).json(
      buildResponse(statusCodes.OK, "S", "Token refreshed successfully", {
        accessToken,
      }),
    );
  },
);
