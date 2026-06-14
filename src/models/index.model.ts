import Accounts from "./accounts.model";
import OTPs from "./otp.model";
import Tokens from "./tokens.model";

Accounts.hasMany(Tokens, {
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
  as: "tokens",
});

Tokens.belongsTo(Accounts, {
  foreignKey: "accountId",
  as: "account",
});

export { Accounts, Tokens, OTPs };
