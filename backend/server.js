import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();

const app=express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/orders",orderRoutes);
app.use("/api/products",productRoutes);

const PORT=process.env.PORT || 5000 ;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

