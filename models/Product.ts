import mongoose, { Schema, Document, models } from 'mongoose';

// 1. Define the TypeScript Interface
// This helps VS Code give us autocomplete and catch errors if we misspell a property
export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
}

// 2. Define the Mongoose Schema
// This tells MongoDB exactly what data types to expect and which fields are required
const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    stock: { type: Number, required: true, default: 0 },
  },
  { 
    timestamps: true // Automatically adds 'createdAt' and 'updatedAt' fields
  }
);

// 3. Export the Model
// IMPORTANT NEXT.JS CONCEPT: 
// In development, Next.js hot-reloads files. If we just do `mongoose.model('Product', ...)` 
// it will try to create the model every time we save a file, crashing the app.
// `models.Product ||` checks if the model already exists before creating a new one.
const Product = models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;