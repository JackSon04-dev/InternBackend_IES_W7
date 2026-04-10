import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    stock: number;
    price: number;
    status: 'active' | 'inactive' | 'out_of_stock';
}

const productSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Please provide a product name'],
            trim: true,
            maxlength: [200, 'Name cannot be more than 200 characters'],
        },
        stock: {
            type: Number,
            required: [true, 'Please provide stock quantity'],
            default: 0,
            min: [0, 'Stock cannot be less than 0'],
        },
        price: {
            type: Number,
            required: [true, 'Please provide a price'],
            min: [0, 'Price cannot be less than 0'],
        },
        status: {
            type: String,
            required: [true, 'Please provide a status'],
            enum: {
                values: ['active', 'inactive', 'out_of_stock'],
                message: '{VALUE} is not a valid status',
            },
            default: 'active',
        },
    },
    {
        timestamps: true,
    }
);

const Product = mongoose.model<IProduct>('Product', productSchema);

export default Product;
