import cors from "cors";
import express, { Application } from "express";

import productRouter from "./controllers/product.ts";

const app: Application = express();

app.use(express.json());

// Eslint ignore
 
app.use(cors({ origin: process.env.FRONTEND_URL ?? "http://localhost:3000" }));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/api/v1/product", productRouter);

export default app;
