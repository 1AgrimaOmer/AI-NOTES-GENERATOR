import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";

export const getCurrentUser = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.json(null); // not logged in
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await UserModel.findById(decoded.userId).select("-password");

    if (!user) {
      return res.json(null);
    }

    return res.status(200).json(user);

  } catch (error) {
    console.log("getCurrentUser error:", error.message);
    return res.json(null);
  }
};
