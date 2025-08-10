import { Router } from "express";
import { getProducts,getProductById,deleteProductByID,updateProductById,createProduct } from "../controllers/product.controller.js";

export const router = Router();

router.get('/',getProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.delete('/:id', deleteProductByID);
router.put('/:id',updateProductById);

