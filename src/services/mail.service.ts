import { ENV } from "../config/env";
import { OTPs } from "../models/index.model";
import CrudServices from "./curd.service";

class MailService extends CrudServices<OTPs> {
  private apiKey: string;
  private templateId: number;

  constructor() {
    super(OTPs);
    this.apiKey = ENV.BREVO_API_KEY;
    this.templateId = 1;
  }

  async sendOTP({
    email,
    name,
    otp,
  }: {
    email: string;
    name: string;
    otp: string;
  }) {
    try {
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": this.apiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: {
            email: "venkimoon4@gmail.com",
            name: "Pinion",
          },
          templateId: this.templateId,
          params: {
            name,
            otp,
          },
          to: [
            {
              email,
              name,
            },
          ],
        }),
      });
      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  }
}

const MailServices = new MailService();

export default MailServices;
