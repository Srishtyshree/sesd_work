import { Request, Response, NextFunction } from 'express';
import Product from '../models/Product.js';

class ProductController {
    async createProduct(req: Request, res: Response, next: NextFunction) {
        try {
            const product = await Product.create(req.body);
            res.status(201).json({ success: true, data: product });
        } catch (error) {
            next(error);
        }
    }

    async getProducts(req: Request, res: Response, next: NextFunction) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const skip = (page - 1) * limit;

            const query: any = {};

            if (req.query.search) {
                query.name = { $regex: req.query.search, $options: 'i' };
            }

            if (req.query.category) {
                query.category = req.query.category;
            }

            const products = await Product.find(query)
                .sort('-createdAt')
                .skip(skip)
                .limit(limit);

            const total = await Product.countDocuments(query);

            res.status(200).json({
                success: true,
                count: products.length,
                total,
                page,
                totalPages: Math.ceil(total / limit),
                data: products
            });
        } catch (error) {
            next(error);
        }
    }

    async getProduct(req: Request, res: Response, next: NextFunction) {
        try {
            const product = await Product.findById(req.params.id);
            if (!product) {
                return res.status(404).json({ success: false, message: 'Product not found' });
            }
            res.status(200).json({ success: true, data: product });
        } catch (error) {
            next(error);
        }
    }

    async updateProduct(req: Request, res: Response, next: NextFunction) {
        try {
            const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
                runValidators: true
            });

            if (!product) {
                return res.status(404).json({ success: false, message: 'Product not found' });
            }
            res.status(200).json({ success: true, data: product });
        } catch (error) {
            next(error);
        }
    }

    async deleteProduct(req: Request, res: Response, next: NextFunction) {
        try {
            const product = await Product.findByIdAndDelete(req.params.id);
            if (!product) {
                return res.status(404).json({ success: false, message: 'Product not found' });
            }
            res.status(200).json({ success: true, message: 'Product successfully deleted' });
        } catch (error) {
            next(error);
        }
    }
}

export default new ProductController();
