import joi from "joi";

const addMsgVal = joi.object({
  content: joi.string().min(2).max(8000),
  reciverId: joi.string().hex().length(24).required(),
});
const updateMsgVal = joi.object({
  content: joi.string().min(2).max(8000),
  reciverId: joi.string().hex().length(24).required(),
});

export { addMsgVal, updateMsgVal };
