import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

class AuthController {
    async register(req: Request, res: Response, next: NextFunction) {
        try {
            const { name, email, password } = req.body;

            const userExists = await User.findOne({ email });
            if (userExists) {
                return res.status(400).json({ success: false, message: 'User already exists' });
            }

            const user = await User.create({ name, email, password });

            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: '30d' });

            res.status(201).json({
                success: true,
                token,
                user: { id: user._id, name: user.name, email: user.email }
            });
        } catch (error) {
            next(error);
        }
    }

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;

            const user = await User.findOne({ email }).select('+password');
            if (!user) {
                return res.status(401).json({ success: false, message: 'Invalid credentials' });
            }

            const isMatch = await user.matchPassword(password);
            if (!isMatch) {
                return res.status(401).json({ success: false, message: 'Invalid credentials' });
            }

            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: '30d' });

            res.status(200).json({
                success: true,
                token,
                user: { id: user._id, name: user.name, email: user.email }
            });
        } catch (error) {
            next(error);
        }
    }

    async getMe(req: any, res: Response, next: NextFunction) {
        try {
            res.status(200).json({
                success: true,
                data: req.user
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new AuthController();
