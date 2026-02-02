import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { errorHandler } from './src/middlewares/error.middleware.js';

import authRoutes from './src/routes/auth.routes.js';
import productRoutes from './src/routes/product.routes.js';

class App {
    public app: Application;

    constructor() {
        this.app = express();
        dotenv.config();
        this.setupMiddlewares();
        this.setupRoutes();
        this.setupErrorHandler();
    }

    private setupMiddlewares(): void {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
        this.app.use(cors());

        if (process.env.NODE_ENV === 'development') {
            this.app.use(morgan('dev'));
        }
    }

    private setupRoutes(): void {
        this.app.get('/', (req: Request, res: Response) => {
            res.json({ message: 'Product Management API' });
        });

        this.app.use('/api/auth', authRoutes);
        this.app.use('/api/products', productRoutes);
    }

    private setupErrorHandler(): void {
        this.app.use(errorHandler);
    }
}

export default new App().app;
