import CrudServices from "./curd.service";
import { Accounts } from "../models/index.model";

class AccountService extends CrudServices<Accounts> {
  constructor() {
    super(Accounts);
  }
}

const AccountServices = new AccountService();

export default AccountServices;
