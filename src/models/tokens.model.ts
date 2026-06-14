import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import { db } from "../config/db";

class Tokens extends Model<
  InferAttributes<Tokens>,
  InferCreationAttributes<Tokens>
> {
  declare id: CreationOptional<string>;
  declare accountId: string;
  declare tokenId: string;
  declare tokenHash: string;
  declare expiryAt: Date;
}

Tokens.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    accountId: {
      type: DataTypes.UUID,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    tokenId: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    tokenHash: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    expiryAt: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notEmpty: true,
        isDate: true,
      },
    },
  },
  {
    sequelize: db,
    timestamps: true,
    underscored: true,
    tableName: "tokens",
    freezeTableName: true,
  },
);

export default Tokens;
