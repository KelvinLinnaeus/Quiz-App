import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";
import { errorHandler } from "../utils/errorHandlers";

export const authAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findById(req.userId);

    if (!user || user.role !== "SuperAdmin")
      return next(errorHandler("Unauthorized Access", 400));

    next();
  } catch (error) {
    next(error);
  }
};
