import express from "express";
import { createProduct, updateProduct, getProducts, deleteProduct, countProduct , getProductById} from "../controlers/productControler.js";

const router = express.Router();

router.post("/",createProduct);
router.get("/count",countProduct);
router.get("/",getProducts);
router.get("/:id",getProductById);
router.put("/:id",updateProduct);
router.delete("/:id",deleteProduct);

export default router;
