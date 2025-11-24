import mongoose from "mongoose";

import { Product } from "../types/product.ts";

const ProductSchema = new mongoose.Schema<Product>({
  title: {
    require: true,
    type: String,
  },
  category: {
    required: true,
    type: String,
  },
  color: {
    required: true,
    type: String,
  },
  imageUrl: {
    required: true,
    type: String,
  },
  brand: {
    required: true,
    type: String,
  },
  price: {
    required: true,
    type: Number,
  },
  discountPrice: {
    required: false,
    type: Number,
  },
  discountPercent: {
    required: false,
    type: Number,
  },
  size: {
    required: true,
    type: [
      {
        name: String,
        quantity: Number,
      },
    ],
  },
  quantity: {
    required: true,
    type: Number,
  },
  isFavorite: {
    type: Boolean,
  },
  description: {
    required: true,
    type: String,
  },
});

export const ProductModel = mongoose.model("Product", ProductSchema);
