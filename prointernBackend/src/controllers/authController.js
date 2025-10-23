import UserModel from "../models/userModel.js";
import {
  getUserFromToken,
  loginUser,
  registerUser,
  resetPasswordService,
  sendResetPasswordLink,
} from "../services/authService.js";

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });

  const user = new UserModel({ name, email, password });

  try {
    const response = await registerUser(user);
    if (response.success) return res.status(200).json(response);
    else return res.status(400).json(response);
  } catch (error) {
    return {
      success: false,
      message: "Registration failed. Please try again later",
    };
  }
};

export const login = async (req, res) => {
  // console.log(req.body)
  const { email, password } = req.body;
  //   console.log(email, password);

  if (!email || !password)
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  try {
    const response = await loginUser(email, password);
    if (response.success) return res.status(200).json(response);
    else return res.status(400).json(response);
  } catch (error) {
    return { success: false, message: "Login failed. Please try again later" };
  }
};

export const forgotPassword = async (req, res) => {
  // console.log(req.body)
  const { email } = req.body;
  //   console.log(email, password);

  if (!email)
    return res
      .status(400)
      .json({ success: false, message: "Email is required" });
  try {
    const response = await sendResetPasswordLink(email);
    if (response.success) return res.status(200).json(response);
    else return res.status(400).json(response);
  } catch (error) {
    return { success: false, message: "Resetting Password failed . Please try again later" };
  }
};

export const resetPassword = async (req, res) => {
  // console.log(req.body)
  const { token,password } = req.body;
    // console.log( password);

  if (!token,!password)
    return res
      .status(400)
      .json({ success: false, message: "Password is required" });
  try {
    // console.log(token,password);
    const response = await resetPasswordService(token,password);
       
    if (response.success) return res.status(200).json(response);
    else return res.status(400).json(response);
  } catch (error) {
    return { success: false, message: "Password Reset failed. Please try again later" };
  }
};

export const getUserFromGivenToken = async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json("Token Not Provided");

  try {
    const response = await getUserFromToken(token);
    if (response.success) return res.status(200).json(response);
    else return res.status(400).json(response);
  } catch (error) {
    return { success: false, message: "Failed to retrive data." };
  }
};
