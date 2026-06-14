import { NextFunction, Request, Response } from "express";
import { statusCodes } from "./constants";

export const buildResponse = (
  code: number,
  status: "S" | "F",
  message: string,
  response: object,
) => {
  return { code, status, message, response };
};

export const throwAPIError = (
  message: string = "Something went wrong",
  statusCode: number = statusCodes.BAD_REQUEST,
  customCode: number = statusCodes.BAD_REQUEST,
) => {
  const error = new Error(message) as Error & {
    level: string;
    statusCode: number;
    customCode: number;
  };
  error.level = "info";
  error.statusCode = statusCode;
  error.customCode = customCode;
  throw error;
};

const handleErrMsg = (error: any) => {
  return error.level === "info" ? error.message : "Something went wrong";
};

export const globalErrHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const message = handleErrMsg(error);
  return res
    .status(error?.statusCode || statusCodes.INTERNAL_SERVER_ERROR)
    .json(
      buildResponse(
        error?.customCode || statusCodes.INTERNAL_SERVER_ERROR,
        "F",
        message,
        { message: error.message },
      ),
    );
};
