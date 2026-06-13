import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  let { token } = req.headers;

  jwt.verify(token, "Khalil", (err, decoded) => {
      if (err) return res.json({ message: "invalid Token", err });
      req.user = decoded
    next();
    "on testing branch";
  });
};
