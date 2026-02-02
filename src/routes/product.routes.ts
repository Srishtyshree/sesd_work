import express from 'express';
import productController from '../controllers/ProductController.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.route('/')
    .get(productController.getProducts)
    .post(protect, productController.createProduct);

router.route('/:id')
    .get(productController.getProduct)
    .put(protect, productController.updateProduct)
    .delete(protect, productController.deleteProduct);

export default router;
