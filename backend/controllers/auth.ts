import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";
import { errorHandler } from "../utils/errorHandlers";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

import crypto from "crypto"; // For generating OTPs

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password, confirmPassword, username } = req.body;

    if (!email || !password || !confirmPassword || !username)
      return next(errorHandler("Fill all credential", 400));

    if (password.length < 6)
      return next(errorHandler("Password must be at least 6 characters", 400));

    if (confirmPassword !== password)
      return next(errorHandler("Passwords do not match", 400));

    const isUser = await User.findOne({ email: email.toLowerCase() });

    if (isUser) return next(errorHandler("User already exist", 400));

    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate OTP
    const otp = crypto.randomInt(100000, 999999).toString(); // Generate a 6-digit OTP
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000); // OTP expires in 5 minutes

    const newUser = await User.create({
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
      otp,
      otpExpires,
    });

    const transporter = (nodemailer as any).createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      service: process.env.SMTP_SERVICE,
      auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const message = `
      <h1>Email Verification</h1>
      <p>Your OTP is <strong>${otp}</strong></p>
      <p>It will expire in 5 minutes. Please use it to verify your email address.</p>
    `;

    await transporter.sendMail({
      from: `"${process.env.SMTP_NAME}" ${process.env.SMTP_MAIL}`,
      to: newUser.email,
      subject: "Verify Your Connect Account",
      html: message,
    });

    const { password: savedPassword, otp: savedOtp, ...rest } = newUser._doc;

    return res.status(200).json({
      message: "Check your email for the OTP to verify your account",
      data: rest,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return next(errorHandler("Fill in all credentials", 400));

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) return next(errorHandler("Invalid Credentials", 400));

    const isPassword = await bcrypt.compare(password, user.password);

    if (!isPassword) return next(errorHandler("Invalid Credentials", 400));

    const tokenData = {
      userId: user._id,
    };

    const accessToken = jwt.sign(tokenData, process.env.ACCESS_TOKEN as any, {
      expiresIn: "48h",
    });

    res.cookie("ACCESS_TOKEN", accessToken, {
      sameSite: "none",
      httpOnly: true,
      secure: true,
      // domain: "connect-oh2cq.ondigitalocean.app",
    });

    const { password: userPassword, ...rest } = user._doc;

    return res.status(200).json({
      message: "Login Successful",
      data: {
        accessToken,
        userInfo: rest,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    res.clearCookie("ACCESS_TOKEN", {
      sameSite: "none",
      httpOnly: true,
      secure: true,
    });
    return res.status(200).json({
      message: "Logged Out",
    });
  } catch (error) {
    next(error);
  }
};

export const verifyAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, otp } = req.body;

    if (!email) return next(errorHandler("Create an Account first", 400));

    if (!otp) return next(errorHandler("OTP required", 400));

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) return next(errorHandler("User not found", 404));

    // Check if OTP is expired
    if (user.otpExpires && user.otpExpires < new Date()) {
      return next(errorHandler("OTP has expired", 400));
    }

    if (user.isEmailVerified) {
      user.otp = undefined; // Clear OTP after verification
      user.otpExpires = undefined;
      await user.save();
      return res.status(200).json({ message: "Email verified successfully" });
    }

    // Check if OTP matches
    if (user.otp !== otp) {
      return next(errorHandler("Invalid OTP", 400));
    }

    // Verify the user
    user.isEmailVerified = true;
    user.otp = undefined; // Clear OTP after verification
    user.otpExpires = undefined;
    await user.save();

    return res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    next(error);
  }
};

export const resendOTP = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);

    if (!user) return next(errorHandler("User not found", 404));

    // Generate a new OTP
    const otp = crypto.randomInt(100000, 999999).toString(); // Generate a 6-digit OTP
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000); // OTP expires in 5 minutes

    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    const transporter = (nodemailer as any).createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      service: process.env.SMTP_SERVICE,
      auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const message = `
      <h1>Email Verification</h1>
      <p>Your OTP is <strong>${otp}</strong></p>
      <p>It will expire in 5 minutes. Please use it to verify your email address.</p>
    `;

    await transporter.sendMail({
      from: `"${process.env.SMTP_NAME}" ${process.env.SMTP_MAIL}`,
      to: user.email,
      subject: "Verify Your Connect Account",
      html: message,
    });

    return res.status(200).json({ message: "OTP resent successfully" });
  } catch (error) {}
};
