import { Request, Response } from "express";

interface AppError extends Error {
  statusCode: number;
}

export default (err: AppError, req: Request, res: Response) => {
  console.log("error", err);
  res.status(err.statusCode).json({ success: false, message: err.message || err });
};
