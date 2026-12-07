import jwt from "jsonwebtoken";
import config from "../config/config.js";

const authMiddleware = (req, res, next) => {
  const authorization = req.header("Authorization");

  let token;

  if (authorization) {
    const parts = authorization.split(" ");
    if (parts.length === 2) {
      if (parts[0] !== "Bearer" || !parts[1]) {
        return res.status(401).send("Invalid Authorization Format");
      }
    } else {
      return res.status(401).send("Invalid Authorization Format");
    }

    token = parts[1];
  } else {
    return res.status(401).send("Authorisation Unavailable");
  }

  try {
    const verification = jwt.verify(token, config.ACCESS_TOKEN_SECRET);
    req.userId = verification.userId;
    req.role = verification.role;
    next();
  } catch (error) {
    console.log("Error in verifying token", error);
    res.status(401).send("Token is not valid");
  }
};

export default authMiddleware;
