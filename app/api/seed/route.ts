import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Product from '@/models/Product';

const seedProducts = [
  {
    name: "Ultra-Light Carbon Road Bike",
    description: "Experience unparalleled speed and agility with our flagship carbon fiber road bike. Engineered for performance and long-distance comfort.",
    price: 3499.99,
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800",
    stock: 5
  },
  {
    name: "Noise-Cancelling Wireless Headphones",
    description: "Industry-leading noise cancellation and crystal-clear audio. Perfect for deep focus or immersive music experiences.",
    price: 349.00,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    stock: 12
  },
  {
    name: "Mechanical Ergonomic Keyboard",
    description: "Customize your typing experience with hot-swappable switches and a sleek aluminum frame. Built for developers and gamers.",
    price: 189.50,
    imageUrl: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800",
    stock: 25
  },
  {
    name: "Smart 4K Designer Monitor",
    description: "Color-accurate 27-inch 4K display with USB-C connectivity. Ideal for digital artists and high-end workstations.",
    price: 699.99,
    imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    stock: 8
  },
  {
    name: "Premium Leather Messenger Bag",
    description: "Handcrafted from full-grain leather. A timeless companion for your daily commute or business trips.",
    price: 245.00,
    imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
    stock: 15
  },
  {
    name: "Minimalist Automatic Watch",
    description: "Swiss-made movement with a sapphire crystal face. Elegance and precision in a modern minimalist design.",
    price: 850.00,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    stock: 3
  }
];

export async function GET() {
  try {
    await connectToDatabase();
    
    // Clear existing products to ensure a fresh "filled" dashboard
    await Product.deleteMany({});
    
    await Product.insertMany(seedProducts);
    
    return NextResponse.json({ message: "Database seeded successfully!" });
  } catch (error) {
    console.error("Seeding failed:", error);
    return NextResponse.json({ error: "Seeding failed" }, { status: 500 });
  }
}
