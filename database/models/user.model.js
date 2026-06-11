import { model, Schema, Types } from "mongoose";

const schema = new Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },

    otp: {
      type: String,
      required: false,
      
    },
    otpExpiry: {
      type: Date,
      required: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { updatedAt: false },
    versionKey: false,
  },
);

export const User = model("User", schema);
