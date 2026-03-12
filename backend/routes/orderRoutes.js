import express from "express";
import{ createOrder,getOrders,deleteOrder, countOrder, resetOrders } from "../controlers/orderControler.js";

const router = express.Router();
router.post("/",createOrder);
router.get("/count",countOrder);
router.delete("/reset",resetOrders);
router.get("/",getOrders);
router.delete("/:id",deleteOrder);
export default router;
