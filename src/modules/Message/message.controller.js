import { Message } from "../../../database/models/message.model.js";
import jwt from "jsonwebtoken";
const addMessage = async (req, res) => {
  let addMessage = await Message.insertMany(req.body);
  res.status(201).json({ message: "successfully", addMessage });
};

const getAllMessages = async (req, res) => {
  let messages = await Message.find({ reciverId: req.user.userId });
  res
    .status(200)
    .json({ username: req.user.username, message: "successfully", messages });
};
  
const deleteMessage = async (req, res) => {
  let message = await Message.findByIdAndDelete(req.params.id, req.body);
  if (!message) return res.status(404).json({ message: "message not found" });
  res.status(200).json({ message: "message deleted successfully " });
};
const updateMessage = async (req, res) => {
  let message = await Message.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!message) return res.status(404).json({ message: "message not found" });
  res.status(200).json({ message: "message updated successfully " });
};

export { addMessage, getAllMessages, deleteMessage, updateMessage };
