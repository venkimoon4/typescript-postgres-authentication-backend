import crypto from "crypto";

export const generateTokenId = () => {
  return crypto.randomBytes(16).toString("hex");
};

export const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};

export const tokenToHash = (token: string) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

export const tokenToHashCompare = (token: string, hash: string) => {
  return crypto.createHash("sha256").update(token).digest("hex") === hash;
};

export const generateOTP = () => {
  let randomOTP = "";
  let numbers = "1234567890";
  for (let i = 0; i <= 5; i++) {
    const randomNumber = Math.round(Math.random() * 9);
    randomOTP += numbers.charAt(randomNumber);
  }
  return randomOTP;
};
