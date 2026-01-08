const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/userModel");

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).send({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const user = await UserModel.findById(decoded.userId);

    if (!user) {
      return res.status(401).send({ message: "Invalid token" });
    }

    req.user = user;     
    next();
  } catch (err) {
    return res.status(401).send({ message: "Unauthorized" });
  }
};

module.exports = { authenticate };
