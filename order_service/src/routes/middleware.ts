import { NextFunction, Request, Response } from "express";
import { ValidateUser } from "../utils/broker/api";

export const RequestAuthorizer = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const token = req.header("authorization");

    if (!token) {
      return res
        .status(403)
        .json({ error: "Unauthorized due to authorization token missing!" });
    }
    const userData = await ValidateUser(token as string);
    req.user = userData;
    next();
  } catch (error) {
    console.log("error", error);
    return res.status(403).json({ error });
  }
};