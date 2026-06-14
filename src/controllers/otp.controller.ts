import { Request, Response } from "express";
import { handleAsync } from "../middlewares/async-handler.middleware";
import { buildResponse, throwAPIError } from "../utils/responses";
import { responseMessages, statusCodes } from "../utils/constants";
import AccountService from "../services/account.service";
import MailServices from "../services/mail.service";
import { generateOTP, tokenToHash } from "../utils/helpers";
import moment from "moment-timezone";

export const sendOTPForMail = handleAsync(
  async (req: Request, res: Response) => {
    let { firstName, lastName, email } = req.body;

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

    const findAccount = await AccountService.findOne({ where: { email } });

    if (findAccount) {
      throwAPIError("This email address already registered with an account");
    }

    const otp = generateOTP();

    const response = await MailServices.sendOTP({
      email,
      name: `${firstName} ${lastName}`,
      otp: otp,
    });

    if (response?.message) {
      throwAPIError(response?.message);
    }

    await MailServices.destroy({
      where: { medium: "EMAIL", identifier: email },
    });

    await MailServices.create({
      medium: "EMAIL",
      identifier: email,
      otp: tokenToHash(otp),
      expiryAt: moment().add(5, "minutes").toDate(),
    });

    return res.status(statusCodes.OK).json(
      buildResponse(statusCodes.OK, "S", "OTP sent successfully", {
        message: "OTP sent successfully",
      }),
    );
  },
);
