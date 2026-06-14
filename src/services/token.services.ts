import CrudServices from "./curd.service";
import { Tokens } from "../models/index.model";

class TokenService extends CrudServices<Tokens> {
  constructor() {
    super(Tokens);
  }
}

const TokenServices = new TokenService();

export default TokenServices;
