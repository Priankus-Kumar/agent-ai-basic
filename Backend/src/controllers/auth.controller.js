import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import {
  CreateAccessToken,
  CreateRefreshToken,
  ReadRefreshToken,
} from "../utils/Auth.token.js";

export const Registercontroller = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const UserExist = await User.findOne({ email });
    if (UserExist) {
      return res.status(401).json({ msg: "Email is already taken" });
    }
    const Users = await User.create({
      email,
      name,
      password: await bcrypt.hash(password, 12),
    });

    const accesstoken = await CreateAccessToken({
      userId: Users._id,
    });

    const refreshtoken = await CreateRefreshToken({
      userId: Users._id,
    });

    res.cookie("refreshtoken", refreshtoken, {
      httpOnly: true,
    });

    await User.findByIdAndUpdate(Users._id, {
      refreshToken: refreshtoken,
    });

    res.status(201).json({
      msg: "Register successfully",
      Users,
      accessToken: accesstoken,
    });
  } catch (error) {
    console.log("Error from the register", error);
    res
      .status(404)
      .json({ msg: "Internal Server error", error: error.message });
  }
};

export const Logincontroller = async (req, res) => {
  try {
    const { email, password } = req.body;
    const UserExist = await User.findOne({ email });
    if (!UserExist) {
      res.status(401).json({ msg: "Invalid email and password." });
    }
    const ComparePassword = await bcrypt.compare(password, UserExist.password);
    if (!ComparePassword) {
      res.status(401).json({ msg: "Invalid email and password." });
    }
    const accesstoken = await CreateAccessToken({ userId: UserExist._id });
    const refreshtoken = await CreateRefreshToken({ userId: UserExist._id });
    res.cookie("refreshtoken", refreshtoken, {
      httpOnly: true,
    });
    await User.findByIdAndUpdate(UserExist._id, {
      refreshToken: refreshtoken,
    });
    res.status(200).json({
      msg: "login successfully",
      user: UserExist,
      accessToken: accesstoken,
    });
  } catch (error) {
    console.log("Error from the login", error);
    res
      .status(404)
      .json({ msg: "Internal Server error", error: error.message });
  }
};

export const Logoutcontroller = async (req, res) => {
  const refreshtoken = req.cookies.refreshtoken;
  try {
    if (refreshtoken) {
      const { userId } = ReadRefreshToken(refreshtoken);
      const user = await User.findById(userId);
      if (user?.refreshToken == refreshtoken) {
        user.refreshToken = null;
        await user.save();
      }
      res.status(200).json({ msg: "Logout successfully" });
    }
  } catch (error) {
    console.log("error from the logout controller", error.message);
    res
      .status(500)
      .json({ msg: "Internal Server Error", error: error.message });
  }
};

export const Getmecontroller = async (req, res) => {
  try {
    const { userId } = req.user;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User data fetched successfully.",
      data: {
        user: {
          email: user.email,
          name: user.name,
          id: user._id,
          role: user.role,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const Refreshcontroller = async (req, res) => {};
