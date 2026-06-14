import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import { db } from "../config/db";

class OTPs extends Model<InferAttributes<OTPs>, InferCreationAttributes<OTPs>> {
  declare id: CreationOptional<string>;
  declare medium: string;
  declare identifier: string;
  declare otp: string;
  declare expiryAt: Date;
}

OTPs.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    medium: {
      type: DataTypes.ENUM("EMAIL", "MOBILE"),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    identifier: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    otp: {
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
    tableName: "otps",
    freezeTableName: true,
  },
);

export default OTPs;
