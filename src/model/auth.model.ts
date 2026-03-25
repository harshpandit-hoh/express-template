import mongoose, { Schema } from "mongoose";

export interface IAuthModel {
  _id?: Schema.Types.ObjectId;
  email: string;
  otp: Array<number>;
  lastOtpGenerated: number;
  lastLogin: Date;
  expiresAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const authSchema = new Schema<IAuthModel>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    otp: [
      {
        type: Number,
        required: true,
      },
    ],
    lastOtpGenerated: {
      type: Number,
      required: true,
    },
    lastLogin: {
      type: Date,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const auth = mongoose.models.auth || mongoose.model("auth", authSchema);
