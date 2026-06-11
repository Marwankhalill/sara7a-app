import { model, Schema, Types } from "mongoose";

const schema = new Schema(
  {
    content: String,
    reciverId: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: { updatedAt: false },
    versionKey: false,
  },
);

export const Message = model("Message", schema);
