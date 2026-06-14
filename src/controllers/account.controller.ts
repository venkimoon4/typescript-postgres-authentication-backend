import { Request, Response } from "express";
import { handleAsync } from "../middlewares/async-handler.middleware";
import { buildResponse, throwAPIError } from "../utils/responses";
import { responseMessages, statusCodes } from "../utils/constants";
import MailServices from "../services/mail.service";
import AccountServices from "../services/account.service";
import {
  generateRefreshToken,
  generateTokenId,
  tokenToHash,
  tokenToHashCompare,
} from "../utils/helpers";
import AuthenticationService from "../services/authentication.services";
import TokenServices from "../services/token.services";
import moment from "moment-timezone";

export const registerAccount = handleAsync(
  async (req: Request, res: Response) => {
    let { firstName, lastName, email, otp, password } = req.body;

    if (!firstName) {
      throwAPIError(responseMessages.fieldIsRequired("First name"));
    }

    if (!lastName) {
      throwAPIError(responseMessages.fieldIsRequired("Last name"));
    }

    if (!email) {
      throwAPIError(responseMessages.fieldIsRequired("Email"));
    }

    email = email.toLowerCase();

    if (!otp) {
      throwAPIError(responseMessages.fieldIsRequired("OTP"));
    }

    if (!password) {
      throwAPIError(responseMessages.fieldIsRequired("Password"));
    }

    const findAccount = await AccountServices.findOne({ where: { email } });

    if (findAccount) {
      throwAPIError("This email address already registered with an account");
    }

    const findOTP = await MailServices.findOne({
      where: { medium: "EMAIL", identifier: email },
    });

    if (!findOTP) {
      throwAPIError(responseMessages.fieldNotFound("OTP"));
    }

    if (!findOTP || findOTP?.expiryAt < new Date()) {
      throwAPIError("OTP is expired");
    }

    const matched = tokenToHashCompare(otp, findOTP?.otp || "");

    if (!matched) {
      throwAPIError(responseMessages.fieldIsInvalid("OTP"));
    }

    const storeAccount = await AccountServices.create({
      fullName: `${firstName} ${lastName}`,
      firstName,
      lastName,
      email,
      password: tokenToHash(password),
    });

    console.log(storeAccount.toJSON());

    await MailServices.destroy({
      where: { medium: "EMAIL", identifier: email },
    });

    return res
      .status(statusCodes.CREATED)
      .json(
        buildResponse(
          statusCodes.CREATED,
          "S",
          "Account registered successfully",
          { message: "Account registered successfully" },
        ),
      );
  },
);

export const loginAccount = handleAsync(async (req: Request, res: Response) => {
  let { email, password } = req.body;

  if (!email) {
    throwAPIError(responseMessages.fieldIsRequired("Email"));
  }

  email = email.toLowerCase();

  if (!password) {
    throwAPIError(responseMessages.fieldIsRequired("Password"));
  }

  const findAccount = await AccountServices.findOne({ where: { email } });

  if (!findAccount) {
    throwAPIError(responseMessages.fieldNotFound("Account"));
  }

  const matched = tokenToHashCompare(password, findAccount?.password || "");

  if (!matched) {
    throwAPIError(responseMessages.fieldIsInvalid("Password"));
  }

  const tokenId = generateTokenId();
  const refreshToken = generateRefreshToken();
  const hashRefreshToken = tokenToHash(refreshToken);
  const accessToken = AuthenticationService.generateAccessToken(
    findAccount?.toJSON() || {},
  );

  await TokenServices.destroy({ where: { accountId: findAccount?.id } });

  await TokenServices.create({
    accountId: findAccount?.id || "",
    tokenId,
    tokenHash: hashRefreshToken,
    expiryAt: moment().add(1, "day").toDate(),
  });

  return res.status(statusCodes.OK).json(
    buildResponse(statusCodes.OK, "S", "Login successful", {
      refreshToken: `${tokenId}:${hashRefreshToken}`,
      accessToken,
    }),
  );
});

export const fetchAccountDetails = handleAsync(
  async (req: Request, res: Response) => {
    const { id } = req.auth!;

    const findAccount = await AccountServices.findByPk(id);

    if (!findAccount) {
      throwAPIError(responseMessages.fieldNotFound("Account"));
    }

    return res.status(statusCodes.OK).json(
      buildResponse(
        statusCodes.OK,
        "S",
        "Account details fetched successfully",
        {
          data: findAccount,
        },
      ),
    );
  },
);
