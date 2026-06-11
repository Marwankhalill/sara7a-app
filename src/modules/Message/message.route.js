import { Router } from "express";
import { verifyToken } from "../../middleware/verifyToken.js";
import {
  addMessage,
  deleteMessage,
  getAllmessages,
  updateMessage,
} from "./message.controller.js";
import { validate } from "../../middleware/validate.js";
import { addMsgVal, updateMsgVal } from "./message.validation.js";

const messageRouter = Router();
messageRouter.use(verifyToken);

messageRouter.post("/add", validate(addMsgVal), addMessage);
messageRouter.get("/get", getAllmessages);
messageRouter.delete("/delete/:id", deleteMessage);
messageRouter.put("/update/:id", validate(updateMsgVal), updateMessage);

export default messageRouter;
