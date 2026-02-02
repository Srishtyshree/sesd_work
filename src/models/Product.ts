import { Document, Schema, model } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    description: string;
    category: string;
    price: number;
    stock: number;
    createdAt: Date;
}

const ProductSchema = new Schema<IProduct>({
    name: {
        type: String,
        required: [true, 'Product must have a name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    category: {
        type: String,
        required: [true, 'Please select a category']
    },
    price: {
        type: Number,
        required: [true, 'Please set a price'],
        min: [0, 'Price cannot be negative']
    },
    stock: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default model<IProduct>('Product', ProductSchema);
