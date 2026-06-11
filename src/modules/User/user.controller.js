import jwt from "jsonwebtoken";
import { User } from "../../../database/models/user.model.js";
import bcrypt from "bcrypt";
import { sendEmail } from "../../utils/SendEmail.js";
import { generateOTP } from "../../middleware/genetateOTP.js";



const signup = async (req, res) => {
  const otp = generateOTP();
  const user = await User.create({
    ...req.body,
    otp,
    otpExpires: Date.now() + 10 * 60 * 1000,
  });

  user.password = undefined;

  await sendEmail(user.email, user.username, otp);

  res.status(201).json({
    message: "User created successfully, OTP sent to email",
    user,
  });
};

const login = async (req, res) => {
  let user = await User.findOne({ email: req.body.email });
  if (!user || !bcrypt.compareSync(req.body.password, user.password))
    return res.status(401).json({ message: "invalid Email or password" });

  jwt.sign(
    { userId: user._id, username: user.username, email: user.email },
    "GGMU",
    (err, token) => {
      res.json({ message: `Hi ${user.username}`, token });
    },
  );
  // console.log(req.body);
};

const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  // 1️⃣ ابحث عن اليوزر
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // 2️⃣ تحقق من OTP
  if (user.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  // 3️⃣ تحقق من انتهاء المدة
  if (user.otpExpiry < Date.now()) {
    return res.status(400).json({ message: "OTP expired" });
  }

  // 4️⃣ غيّر الحالة
  user.isVerified = true;

  // 5️⃣ امسح OTP ووقت الانتهاء
  user.otp = undefined;
  user.otpExpiry = undefined;

  await user.save();

  res.json({ message: "User verified successfully" });
};

export { signup, login, verifyOTP };
