import express, { NextFunction, Request, Response } from "express";
import { ProductModel } from "../models/product.model.ts";
import { Product } from "../types/product.js";

const router = express.Router();

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await ProductModel.find().limit(5);
    res.status(200).json({ data: product });
  } catch (error: unknown) {
    if (error instanceof Error) {
      next({ message: error.message, statusCode: 400 });
    } else {
      next({ message: error, statusCode: 400 });
    }
  }
});

router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const product = await ProductModel.findById(id);
    if (!product) {
      throw new Error("Product not found");
    }
    res.status(200).json({ data: product });
  } catch (error: unknown) {
    if (error instanceof Error) {
      next({ message: error.message, statusCode: 400 });
    } else {
      next({ message: error, statusCode: 400 });
    }
  }
});

router.post("/", async (req: Request, res: Response) => {
  const product = await ProductModel.insertOne({ ...req.body });
  res.status(201).json({ data: product });
});

router.put("/:id", async (req: Request<{ id: string }, unknown, Partial<Product>>, res: Response) => {
  const { id } = req.params;
  const values = req.body;
  const product = await ProductModel.findByIdAndUpdate(id, values);
  res.status(200).json({ data: product });
});

router.delete("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await ProductModel.findByIdAndDelete(id);
  res.status(200).json({ data: product });
});

export default router;
