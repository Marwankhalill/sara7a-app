import { Router } from "express";
import { login, signup, verifyOTP } from "./user.controller.js";
import { checkEmail } from "../../middleware/checkEmail.js";
import { validate } from "../../middleware/validate.js";
import { loginVal, signupVal } from "./user.validation.js";

const userRouter = Router();

userRouter.post("/signup", validate(signupVal), checkEmail, signup);
userRouter.post("/login", validate(loginVal), login);
userRouter.post("/otp", verifyOTP);

export default userRouter;
