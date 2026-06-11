import joi from "joi";
const signupVal = joi.object({
  username: joi
    .string()
    .min(8)
    .max(40)
    // .messages({
    //   "string.min": "Username must be written KH",
    // })

    .required(),
  email: joi.string().email().message("Enter Your Email").required(),
  password: joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")).required(),
});

const loginVal = joi.object({
  email: joi.string().email().message("Enter Your Email").required(),
  password: joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")).required(),
});

export { signupVal, loginVal };
